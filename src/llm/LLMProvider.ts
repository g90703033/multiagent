export interface LLMResponse {
    content: string;
    usage?: {
        promptTokens: number;
        completionTokens: number;
    };
}

export interface LLMProvider {
    generate(prompt: string, systemPrompt?: string): Promise<LLMResponse>;
}
