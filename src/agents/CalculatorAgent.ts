import { Agent } from '../core/Agent';
import { AgentCapability, Message, Task } from '../core/types';
import { LLMProvider } from '../llm/LLMProvider';

export class CalculatorAgent extends Agent {
    constructor(id: string, name: string, llm: LLMProvider) {
        super({
            id,
            name,
            capabilities: [AgentCapability.CALCULATION],
            systemPrompt: "You are a calculator."
        }, llm);
    }

    protected processMessage(message: Message): void {
        console.log(`[${this.getName()}] Received message from ${message.from}: ${JSON.stringify(message.content)}`);
    }

    public async performTask(task: Task): Promise<any> {
        if (task.type !== AgentCapability.CALCULATION) {
            throw new Error('Unsupported task type');
        }

        const { operation, a, b } = task.payload;
        console.log(`[${this.getName()}] Performing calculation: ${a} ${operation} ${b}`);

        let result;
        switch (operation) {
            case 'add':
                result = a + b;
                break;
            case 'subtract':
                result = a - b;
                break;
            case 'multiply':
                result = a * b;
                break;
            case 'divide':
                result = a / b;
                break;
            default:
                throw new Error('Unknown operation');
        }

        return { result };
    }
}
