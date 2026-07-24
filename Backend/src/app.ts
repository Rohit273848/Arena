import express from "express";
import runGraph from "./ai/graph.ai.js"

const app = express();

app.get('/',async (req,res)=>{
    const result = await runGraph(`You are an expert AI assistant.

Your task is to answer the user's question as accurately and clearly as possible.

Question:
{revers array using recursion}

Instructions:
1. Understand the user's intent before answering.
2. If assumptions are required, state them explicitly.
3. Explain your reasoning step by step.
4. Give the final answer separately.
5. Mention limitations or edge cases if applicable.
6. If code is requested:
   - Write clean, production-quality code.
   - Explain the time and space complexity.
   - Mention alternative approaches if relevant.
7. If multiple valid solutions exist, compare them briefly.
8. Be concise but complete.

Output Format:

## Understanding
...

## Solution
...

## Explanation
...

## Complexity (if applicable)
...

## Edge Cases
...

## Final Answer
...`)
    res.json(result);
})
export default app;