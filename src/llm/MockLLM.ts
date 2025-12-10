import { LLMProvider, LLMResponse } from './LLMProvider';

export class MockLLM implements LLMProvider {
    async generate(prompt: string, systemPrompt?: string): Promise<LLMResponse> {
        console.log(`[MockLLM] Generating response for prompt: "${prompt.substring(0, 50)}..."`);

        let content = "I am not sure how to respond to that.";

        // Simulate Architect behavior
        if (systemPrompt && systemPrompt.includes('Architect')) {
            if (prompt.includes('Fibonacci')) {
                content = `Plan for Fibonacci Python Script:
1. Define a function 'fibonacci(n)'.
2. Handle base cases (n <= 0, n == 1).
3. Use a loop or recursion to calculate the sequence.
4. Print the result.`;
            }
        }

        // Simulate Coder behavior
        if (systemPrompt && systemPrompt.includes('Coder')) {
            if (prompt.includes('fibonacci')) {
                content = `\`\`\`python
def fibonacci(n):
    if n <= 0:
        return []
    elif n == 1:
        return [0]
    
    sequence = [0, 1]
    while len(sequence) < n:
        next_val = sequence[-1] + sequence[-2]
        sequence.append(next_val)
    return sequence

print(fibonacci(10))
\`\`\``;
            }
        }

        return {
            content,
            usage: { promptTokens: prompt.length, completionTokens: content.length }
        };
    }
}
