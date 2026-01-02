import type OpenAI from 'openai'
import {
  dadJoke,
  dadJokeToolDefinition,
  reddit,
  redditToolDefinition,
  genertateImage,
  generateImageToolDefinition,
} from './tools'

export const runTool = async (
  toolCall: OpenAI.Chat.Completions.ChatCompletionMessageToolCall,
  userMessage: string
) => {
  const input = {
    userMessage,
    toolArgs: JSON.parse(toolCall.function.arguments || '{}'),
  }

  switch (toolCall.function.name) {
    case generateImageToolDefinition.name:
      return genertateImage(input)
    case dadJokeToolDefinition.name:
      return dadJoke(input)
    case redditToolDefinition.name:
      return reddit(input)
    default:
      return 'Unknown tool'
  }
}
