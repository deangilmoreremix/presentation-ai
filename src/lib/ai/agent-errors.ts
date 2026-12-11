/**
 * Turn a chat/stream error into a message the user can act on. The agent
 * route reports provider failures (e.g. a rejected OpenAI key) as a stream
 * "error" event, which useChat exposes as `error`.
 */
export function describeAgentError(error: Error): string {
  const message = error.message || "Something went wrong.";
  if (/api key|401|unauthori[sz]ed|incorrect api key/i.test(message)) {
    return "The AI service rejected the API key. Add a valid OpenAI API key in Settings, or ask the site owner to update OPENAI_API_KEY.";
  }
  if (/429|rate limit|quota/i.test(message)) {
    return "The AI service is rate limited or out of quota. Wait a moment and try again, or check the OpenAI account's billing.";
  }
  return message;
}
