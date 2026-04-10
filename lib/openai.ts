import OpenAI from "openai"

export const openai = new Proxy({} as OpenAI, {
  get(_, prop) {
    if (!_client) _client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! })
    return (_client as any)[prop]
  },
})

let _client: OpenAI | null = null

export async function generateEmbedding(text: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: process.env.OPENAI_EMBEDDING_MODEL || "text-embedding-3-small",
    input: text,
  })
  return response.data[0].embedding
}