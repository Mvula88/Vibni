import { Anthropic } from '@anthropic-ai/sdk'

export class StreamingGenerator {
  private anthropic: Anthropic

  constructor() {
    this.anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY!,
    })
  }

  async *generateStream(
    prompt: string,
    type: 'full-app' | 'component' | 'api' | 'database' | 'ui',
    context?: any
  ): AsyncGenerator<{
    type: 'start' | 'token' | 'file' | 'complete' | 'error'
    content?: string
    file?: { path: string; content: string }
    metadata?: any
  }> {
    try {
      yield { type: 'start', metadata: { timestamp: Date.now() } }

      const systemPrompt = this.getSystemPrompt(type)
      const userPrompt = this.formatPrompt(prompt, context)

      const stream = await this.anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 8000,
        temperature: 0.7,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
        stream: true,
      })

      let buffer = ''
      let currentFile: { path: string; content: string } | null = null
      let inCodeBlock = false
      let codeBlockType = ''

      for await (const chunk of stream) {
        if (chunk.type === 'content_block_delta') {
          const text = chunk.delta.text || ''
          buffer += text
          
          yield { type: 'token', content: text }

          const lines = buffer.split('\n')
          buffer = lines[lines.length - 1]

          for (let i = 0; i < lines.length - 1; i++) {
            const line = lines[i]

            if (line.startsWith('```')) {
              if (!inCodeBlock) {
                inCodeBlock = true
                codeBlockType = line.slice(3).trim()
              } else {
                if (currentFile) {
                  yield { type: 'file', file: currentFile }
                  currentFile = null
                }
                inCodeBlock = false
                codeBlockType = ''
              }
            } else if (inCodeBlock) {
              if (line.startsWith('// File: ') || line.startsWith('# File: ')) {
                const path = line.replace(/^(\/\/ File: |# File: )/, '').trim()
                currentFile = { path, content: '' }
              } else if (currentFile) {
                currentFile.content += line + '\n'
              }
            }
          }
        }
      }

      if (currentFile) {
        yield { type: 'file', file: currentFile }
      }

      yield { 
        type: 'complete', 
        metadata: { 
          timestamp: Date.now(),
          model: 'claude-3-5-sonnet-20241022'
        } 
      }
    } catch (error) {
      yield { 
        type: 'error', 
        content: error instanceof Error ? error.message : 'Generation failed' 
      }
    }
  }

  private getSystemPrompt(type: string): string {
    const basePrompt = `You are Vibni AI, an expert full-stack application generator.
    Generate production-ready code using Next.js 14+, TypeScript, Tailwind CSS, and Supabase.
    
    IMPORTANT: For each file you generate, start with a comment indicating the file path.
    Example:
    \`\`\`tsx
    // File: app/page.tsx
    [file content here]
    \`\`\`
    
    Generate complete, working code with proper imports and exports.`

    const typePrompts: Record<string, string> = {
      'full-app': 'Generate a complete application with all necessary files.',
      'component': 'Generate a reusable React component with TypeScript.',
      'api': 'Generate API routes with proper error handling.',
      'database': 'Generate database schema and migrations.',
      'ui': 'Generate beautiful UI components using Tailwind CSS.'
    }

    return `${basePrompt}\n\n${typePrompts[type] || ''}`
  }

  private formatPrompt(prompt: string, context?: any): string {
    let formatted = prompt

    if (context?.existingCode) {
      formatted += `\n\nExisting code:\n${context.existingCode}`
    }

    if (context?.techStack) {
      formatted += `\n\nTech stack: ${context.techStack.join(', ')}`
    }

    if (context?.requirements) {
      formatted += `\n\nRequirements:\n${context.requirements.join('\n- ')}`
    }

    return formatted
  }
}

export const streamingGenerator = new StreamingGenerator()