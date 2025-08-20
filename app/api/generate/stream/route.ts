import { NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { streamingGenerator } from '@/lib/ai/streaming-generator'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' }
    })
  }

  const body = await request.json()
  const { prompt, projectId, type, context } = body

  if (!prompt || !projectId || !type) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    })
  }

  const encoder = new TextEncoder()
  const stream = new TransformStream()
  const writer = stream.writable.getWriter()

  // Start generation in background
  (async () => {
    try {
      const generatedFiles: any[] = []
      let totalTokens = 0
      const startTime = Date.now()

      for await (const chunk of streamingGenerator.generateStream(prompt, type, context)) {
        const message = JSON.stringify(chunk) + '\n'
        await writer.write(encoder.encode(`data: ${message}\n`))

        if (chunk.type === 'file' && chunk.file) {
          generatedFiles.push(chunk.file)
        }

        if (chunk.type === 'token') {
          totalTokens++
        }

        if (chunk.type === 'complete') {
          // Save generation to database
          await supabase.from('generations').insert({
            user_id: user.id,
            project_id: projectId,
            prompt,
            type,
            result: { files: generatedFiles },
            metadata: {
              model: chunk.metadata?.model,
              tokens_used: totalTokens,
              generation_time: Date.now() - startTime
            }
          })
        }
      }

      await writer.write(encoder.encode('data: [DONE]\n\n'))
    } catch (error) {
      const errorMessage = JSON.stringify({ 
        type: 'error', 
        content: error instanceof Error ? error.message : 'Generation failed' 
      })
      await writer.write(encoder.encode(`data: ${errorMessage}\n\n`))
    } finally {
      await writer.close()
    }
  })()

  return new Response(stream.readable, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}