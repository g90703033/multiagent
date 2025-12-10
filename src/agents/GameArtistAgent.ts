import { Agent } from '../core/Agent';
import { AgentCapability, Message, Task } from '../core/types';
import { LLMProvider } from '../llm/LLMProvider';

export class GameArtistAgent extends Agent {
    constructor(id: string, name: string, llm: LLMProvider) {
        super({
            id,
            name,
            capabilities: [AgentCapability.GENERAL],
            systemPrompt: "You are a Game Concept Artist. Design characters, environments, and assets. Provide detailed visual descriptions and style guides."
        }, llm);
    }

    protected processMessage(message: Message): void {
        console.log(`[${this.getName()}] Received message: ${JSON.stringify(message.content)}`);
    }

    public async performTask(task: Task): Promise<any> {
        console.log(`[${this.getName()}] Designing Asset...`);

        const response = await this.llm.generate(task.payload, this.config.systemPrompt);

        return { design: response.content };
    }
}
