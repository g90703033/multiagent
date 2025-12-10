import { AgentConfig, Message, Task } from './types';
import { LLMProvider } from '../llm/LLMProvider';

export interface LLMAgentConfig extends AgentConfig {
    systemPrompt: string;
}

export abstract class Agent {
    protected config: LLMAgentConfig;
    protected inbox: Message[] = [];
    protected llm: LLMProvider;

    constructor(config: LLMAgentConfig, llm: LLMProvider) {
        this.config = config;
        this.llm = llm;
    }

    public getId(): string {
        return this.config.id;
    }

    public getName(): string {
        return this.config.name;
    }

    public getCapabilities() {
        return this.config.capabilities;
    }

    public receiveMessage(message: Message): void {
        this.inbox.push(message);
        this.processMessage(message);
    }

    protected abstract processMessage(message: Message): void;

    public abstract performTask(task: Task): Promise<any>;
}
