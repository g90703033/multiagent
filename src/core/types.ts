export enum AgentCapability {
    CALCULATION = 'CALCULATION',
    TEXT_PROCESSING = 'TEXT_PROCESSING',
    GENERAL = 'GENERAL',
}

export interface Task {
    id: string;
    type: AgentCapability;
    payload: any;
}

export interface Message {
    from: string;
    to: string;
    content: any;
    type: 'TASK_RESULT' | 'TASK_ASSIGNMENT' | 'INFO';
}

export interface AgentConfig {
    id: string;
    name: string;
    capabilities: AgentCapability[];
}
