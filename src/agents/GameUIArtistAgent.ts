import { Agent } from '../core/Agent';
import { AgentCapability, Message, Task } from '../core/types';
import { LLMProvider } from '../llm/LLMProvider';

export class GameUIArtistAgent extends Agent {
    constructor(id: string, name: string, llm: LLMProvider) {
        super({
            id,
            name,
            capabilities: [AgentCapability.GENERAL],
            systemPrompt: "You are a Game UI Artist. Design intuitive and visually appealing user interfaces for games. Provide descriptions, layouts, or CSS/SVG code."
        }, llm);
    }

    protected processMessage(message: Message): void {
        console.log(`[${this.getName()}] Received message: ${JSON.stringify(message.content)}`);
    }

    public async performTask(task: Task): Promise<any> {
        console.log(`[${this.getName()}] Designing UI...`);

        const response = await this.llm.generate(task.payload, this.config.systemPrompt);

        return { design: response.content };
    }
}
