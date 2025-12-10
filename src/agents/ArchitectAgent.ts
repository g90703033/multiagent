import { Agent } from '../core/Agent';
import { AgentCapability, Message, Task } from '../core/types';
import { LLMProvider } from '../llm/LLMProvider';

export class ArchitectAgent extends Agent {
    constructor(id: string, name: string, llm: LLMProvider) {
        super({
            id,
            name,
            capabilities: [AgentCapability.GENERAL], // Architect is general purpose planner
            systemPrompt: "You are a software architect. Break down the user request into technical steps."
        }, llm);
    }

    protected processMessage(message: Message): void {
        console.log(`[${this.getName()}] Received message: ${JSON.stringify(message.content)}`);
    }

    public async performTask(task: Task): Promise<any> {
        console.log(`[${this.getName()}] Architecting solution for: ${task.payload}`);

        const response = await this.llm.generate(task.payload, this.config.systemPrompt);

        return { plan: response.content };
    }
}
