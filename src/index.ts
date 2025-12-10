import { Orchestrator } from './core/Orchestrator';
import { ArchitectAgent } from './agents/ArchitectAgent';
import { CoderAgent } from './agents/CoderAgent';
import { QAAgent } from './agents/QAAgent';
import { GameUIArtistAgent } from './agents/GameUIArtistAgent';
import { GameArtistAgent } from './agents/GameArtistAgent';
import { GeminiProvider } from './llm/GeminiProvider';
import { AgentCapability, Task } from './core/types';

async function main() {
    console.log('--- Starting LLM Multi-Agent System Demo (Gemini) ---');

    // Replace 'YOUR_GEMINI_API_KEY' with your actual key or use process.env.GEMINI_API_KEY
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not set in environment variables.");
    }
    const llm = new GeminiProvider(apiKey);

    const orchestrator = new Orchestrator();

    const architect = new ArchitectAgent('agent-arch-01', 'Architect', llm);
    const coder = new CoderAgent('agent-coder-01', 'Coder', llm);
    const qa = new QAAgent('agent-qa-01', 'QA', llm);
    const uiArtist = new GameUIArtistAgent('agent-ui-01', 'UI Artist', llm);
    const conceptArtist = new GameArtistAgent('agent-art-01', 'Concept Artist', llm);

    orchestrator.registerAgent(architect);
    orchestrator.registerAgent(coder);
    orchestrator.registerAgent(qa);
    orchestrator.registerAgent(uiArtist);
    orchestrator.registerAgent(conceptArtist);

    // --- Coding Flow ---
    console.log('\n=== Coding Workflow ===');

    // Step 1: Architect plans the solution
    console.log('\n--- Step 1: Architect Planning ---');
    const planTask: Task = {
        id: 'task-plan-001',
        type: AgentCapability.GENERAL,
        payload: 'Create a Python script to calculate Fibonacci numbers.',
    };

    const planResult = await architect.performTask(planTask);
    console.log('Architect Plan:\n', planResult.plan);

    // Step 2: Coder implements the plan
    console.log('\n--- Step 2: Coder Implementation ---');
    const codeTask: Task = {
        id: 'task-code-001',
        type: AgentCapability.GENERAL,
        payload: `Implement this plan:\n${planResult.plan} \nContext: fibonacci`,
    };

    const codeResult = await coder.performTask(codeTask);
    console.log('Generated Code:\n', codeResult.code);

    // Step 3: QA reviews the code
    console.log('\n--- Step 3: QA Review ---');
    const qaTask: Task = {
        id: 'task-qa-001',
        type: AgentCapability.GENERAL,
        payload: `Review this code:\n${codeResult.code}`,
    };

    const qaResult = await qa.performTask(qaTask);
    console.log('QA Review:\n', qaResult.review);


    // --- Game Design Flow ---
    console.log('\n=== Game Design Workflow ===');

    // Step 4: UI Design
    console.log('\n--- Step 4: UI Design ---');
    const uiTask: Task = {
        id: 'task-ui-001',
        type: AgentCapability.GENERAL,
        payload: 'Design a main menu for a Sci-Fi RPG. Include "New Game", "Load Game", "Options", "Credits". Use a neon blue and black color scheme.',
    };
    const uiResult = await uiArtist.performTask(uiTask);
    console.log('UI Design:\n', uiResult.design);

    // Step 5: Concept Art
    console.log('\n--- Step 5: Concept Art ---');
    const artTask: Task = {
        id: 'task-art-001',
        type: AgentCapability.GENERAL,
        payload: 'Design the main protagonist: A cybernetic bounty hunter with a plasma arm. Dark, gritty style.',
    };
    const artResult = await conceptArtist.performTask(artTask);
    console.log('Concept Art:\n', artResult.design);

    console.log('\n--- Demo Completed ---');
}

main().catch(console.error);
