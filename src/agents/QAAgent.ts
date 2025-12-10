import { Agent } from '../core/Agent';
import { AgentCapability, Message, Task } from '../core/types';
import { LLMProvider } from '../llm/LLMProvider';

export class QAAgent extends Agent {
    constructor(id: string, name: string, llm: LLMProvider) {
        super({
            id,
            name,
            capabilities: [AgentCapability.GENERAL],
            systemPrompt: "You are a QA engineer. Review the provided code for bugs, errors, and improvements. Provide a pass/fail assessment."
        }, llm);
    }

    protected processMessage(message: Message): void {
        console.log(`[${this.getName()}] Received message: ${JSON.stringify(message.content)}`);
    }

    public async performTask(task: Task): Promise<any> {
        console.log(`[${this.getName()}] Reviewing code...`);

        const response = await this.llm.generate(task.payload, this.config.systemPrompt);

        return { review: response.content };
    }
}
