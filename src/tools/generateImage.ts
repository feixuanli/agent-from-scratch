import { z } from 'zod'
import type { ToolFn } from '../../types'
import { openai } from '../ai'
import { logMessage } from '../ui'

export const generateImageToolDefinition = {
  name: 'generate_image',
  parameters: z.object({
    prompt: z.string().describe(
      `prompt for the image. Be sure to consider the user's original message when make the prompt. If you are unsure, then ask
            the user to provide more detail`
    ),
  }),
  description: 'generate an image',
}

type Args = z.infer<typeof generateImageToolDefinition.parameters>

export const genertateImage: ToolFn<Args, string> = async ({
  toolArgs,
  userMessage,
}) => {
  const res = await openai.images.generate({
    model: 'dall-e-3',
    prompt: toolArgs.prompt,
    n: 1,
    size: '1024x1024',
  })

  logMessage({ role: 'user', content: toolArgs.prompt })

  return res.data[0].url!
}
