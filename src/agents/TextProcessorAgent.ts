import { Agent } from '../core/Agent';
import { AgentCapability, Message, Task } from '../core/types';
import { LLMProvider } from '../llm/LLMProvider';

export class TextProcessorAgent extends Agent {
    constructor(id: string, name: string, llm: LLMProvider) {
        super({
            id,
            name,
            capabilities: [AgentCapability.TEXT_PROCESSING],
            systemPrompt: "You are a text processor."
        }, llm);
    }

    protected processMessage(message: Message): void {
        console.log(`[${this.getName()}] Received message from ${message.from}: ${JSON.stringify(message.content)}`);
    }

    public async performTask(task: Task): Promise<any> {
        if (task.type !== AgentCapability.TEXT_PROCESSING) {
            throw new Error('Unsupported task type');
        }

        const { action, text } = task.payload;
        console.log(`[${this.getName()}] Processing text: "${text}" with action: ${action}`);

        let result;
        switch (action) {
            case 'uppercase':
                result = text.toUpperCase();
                break;
            case 'lowercase':
                result = text.toLowerCase();
                break;
            case 'reverse':
                result = text.split('').reverse().join('');
                break;
            default:
                throw new Error('Unknown action');
        }

        return { result };
    }
}
