import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

export interface GenerationRequest {
  prompt: string
  projectId: string
  type: 'full-app' | 'component' | 'api' | 'database' | 'ui'
  context?: {
    existingCode?: string
    techStack?: string[]
    preferences?: Record<string, unknown>
  }
}

export interface GenerationResponse {
  success: boolean
  code?: {
    files: Array<{
      path: string
      content: string
      type: 'tsx' | 'ts' | 'css' | 'json' | 'sql'
    }>
    dependencies?: string[]
    migrations?: string[]
  }
  error?: string
  metadata?: {
    generationTime: number
    tokensUsed: number
    model: string
  }
}

export class VibniGenerator {
  private async generateSystemPrompt(type: GenerationRequest['type']): Promise<string> {
    const basePrompt = `You are Vibni AI, an expert full-stack application generator. 
    You create production-ready code using Next.js 14+, TypeScript, Tailwind CSS, shadcn/ui, and Supabase.
    Always follow best practices, ensure type safety, and create accessible, performant code.`

    const typePrompts = {
      'full-app': `Generate a complete application structure with all necessary files, 
        including pages, components, API routes, database schema, and configuration.`,
      'component': `Generate a reusable React component with TypeScript and Tailwind CSS styling.`,
      'api': `Generate API routes and backend logic with proper error handling and validation.`,
      'database': `Generate Supabase database schema, migrations, and Row Level Security policies.`,
      'ui': `Generate beautiful UI components using shadcn/ui and Tailwind CSS.`
    }

    return `${basePrompt}\n\n${typePrompts[type]}`
  }

  async generate(request: GenerationRequest): Promise<GenerationResponse> {
    try {
      const startTime = Date.now()
      const systemPrompt = await this.generateSystemPrompt(request.type)

      const message = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 8000,
        temperature: 0.7,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: this.formatUserPrompt(request)
          }
        ]
      })

      const generatedCode = this.parseGeneratedCode(message.content[0].text)

      return {
        success: true,
        code: generatedCode,
        metadata: {
          generationTime: Date.now() - startTime,
          tokensUsed: message.usage.input_tokens + message.usage.output_tokens,
          model: 'claude-3-5-sonnet-20241022'
        }
      }
    } catch (error) {
      console.error('Generation error:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Generation failed'
      }
    }
  }

  private formatUserPrompt(request: GenerationRequest): string {
    let prompt = request.prompt

    if (request.context?.existingCode) {
      prompt += `\n\nExisting code context:\n${request.context.existingCode}`
    }

    if (request.context?.techStack) {
      prompt += `\n\nTech stack: ${request.context.techStack.join(', ')}`
    }

    return prompt
  }

  private parseGeneratedCode(content: string): GenerationResponse['code'] {
    const files: GenerationResponse['code']['files'] = []
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g
    let match

    while ((match = codeBlockRegex.exec(content)) !== null) {
      const language = match[1] || 'text'
      const code = match[2]
      
      const pathMatch = code.match(/^\/\/ File: (.+)\n/)
      if (pathMatch) {
        const path = pathMatch[1]
        const fileContent = code.replace(pathMatch[0], '')
        
        files.push({
          path,
          content: fileContent,
          type: this.getFileType(path)
        })
      }
    }

    return {
      files,
      dependencies: this.extractDependencies(content),
      migrations: this.extractMigrations(content)
    }
  }

  private getFileType(path: string): 'tsx' | 'ts' | 'css' | 'json' | 'sql' {
    const extension = path.split('.').pop()
    switch (extension) {
      case 'tsx': return 'tsx'
      case 'ts': return 'ts'
      case 'css': return 'css'
      case 'json': return 'json'
      case 'sql': return 'sql'
      default: return 'ts'
    }
  }

  private extractDependencies(content: string): string[] {
    const deps: string[] = []
    const depRegex = /npm install ([^\n]+)/g
    let match

    while ((match = depRegex.exec(content)) !== null) {
      deps.push(...match[1].split(' ').filter(d => d.trim()))
    }

    return [...new Set(deps)]
  }

  private extractMigrations(content: string): string[] {
    const migrations: string[] = []
    const migrationRegex = /-- Migration: ([^\n]+)\n([\s\S]*?)(?=-- Migration:|$)/g
    let match

    while ((match = migrationRegex.exec(content)) !== null) {
      migrations.push(match[2].trim())
    }

    return migrations
  }
}

export const generator = new VibniGenerator()