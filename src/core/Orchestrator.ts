import { Agent } from './Agent';
import { Task, AgentCapability, Message } from './types';

export class Orchestrator {
    private agents: Map<string, Agent> = new Map();

    public registerAgent(agent: Agent): void {
        this.agents.set(agent.getId(), agent);
        console.log(`[Orchestrator] Registered agent: ${agent.getName()} (${agent.getId()})`);
    }

    public async dispatchTask(task: Task): Promise<any> {
        console.log(`[Orchestrator] Received task: ${task.id} (Type: ${task.type})`);

        // For this demo, we find the first agent that has the capability (or just any agent if GENERAL)
        const suitableAgent = this.findCapableAgent(task.type);

        if (!suitableAgent) {
            throw new Error(`No agent found with capability: ${task.type}`);
        }

        console.log(`[Orchestrator] Delegating task to: ${suitableAgent.getName()}`);

        const result = await suitableAgent.performTask(task);

        return result;
    }

    private findCapableAgent(capability: AgentCapability): Agent | undefined {
        for (const agent of this.agents.values()) {
            if (agent.getCapabilities().includes(capability)) {
                return agent;
            }
        }
        return undefined;
    }

    public broadcast(message: any): void {
        this.agents.forEach(agent => {
            agent.receiveMessage({
                from: 'Orchestrator',
                to: agent.getId(),
                content: message,
                type: 'INFO'
            });
        });
    }
}
