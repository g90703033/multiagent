import { GoogleGenerativeAI } from '@google/generative-ai';
import { LLMProvider, LLMResponse } from './LLMProvider';

export class GeminiProvider implements LLMProvider {
    private genAI: GoogleGenerativeAI;
    private model: any;

    constructor(apiKey: string) {
        this.genAI = new GoogleGenerativeAI(apiKey);
        this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    }

    async generate(prompt: string, systemPrompt?: string): Promise<LLMResponse> {
        console.log('[GeminiProvider] Sending request to Gemini...');

        const maxRetries = 3;
        let attempt = 0;

        while (attempt < maxRetries) {
            try {
                // Gemini Pro doesn't strictly support "system" role in the same way as OpenAI in the basic API,
                // but we can prepend it to the prompt or use the chat history.
                // For simplicity here, we prepend.
                const fullPrompt = systemPrompt ? `${systemPrompt}\n\nUser: ${prompt}` : prompt;

                const result = await this.model.generateContent(fullPrompt);
                const response = await result.response;
                const text = response.text();

                return {
                    content: text,
                    usage: {
                        promptTokens: 0, // SDK doesn't always return usage easily in basic call
                        completionTokens: 0
                    }
                };
            } catch (error: any) {
                if (error.message.includes('429') || error.status === 429) {
                    attempt++;
                    const delay = Math.pow(2, attempt) * 1000; // Exponential backoff: 2s, 4s, 8s
                    console.warn(`[GeminiProvider] Rate limit hit. Retrying in ${delay}ms... (Attempt ${attempt}/${maxRetries})`);
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    console.error('Gemini API Error:', error);
                    return {
                        content: "Error generating response from Gemini.",
                    };
                }
            }
        }

        return {
            content: "Error: Rate limit exceeded after retries.",
        };
    }
}
