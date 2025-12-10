import { Agent } from '../core/Agent';
import { AgentCapability, Message, Task } from '../core/types';
import { LLMProvider } from '../llm/LLMProvider';

export class CoderAgent extends Agent {
    constructor(id: string, name: string, llm: LLMProvider) {
        super({
            id,
            name,
            capabilities: [AgentCapability.GENERAL], // Coder is general purpose implementer
            systemPrompt: "You are a senior developer. Write code based on the architect's plan."
        }, llm);
    }

    protected processMessage(message: Message): void {
        console.log(`[${this.getName()}] Received message: ${JSON.stringify(message.content)}`);
    }

    public async performTask(task: Task): Promise<any> {
        console.log(`[${this.getName()}] Writing code based on plan...`);

        const response = await this.llm.generate(task.payload, this.config.systemPrompt);

        return { code: response.content };
    }
}
