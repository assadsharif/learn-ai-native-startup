Done when: I can run a tiny AI worker that follows a bounded agent loop, stops when either the chosen turn limit or dollar limit is reached, and has tests verifying its stopping behavior.

Route: On my own
Hours: total 12

# Step 02 notes: How AI Workers Work

## Key Terms

1. **Model:** AI ka woh hissa jo input samajhta hai, decisions leta hai aur jawab generate karta hai.

2. **Token:** Text ka chhota hissa jise AI model input aur output process karne ke liye use karta hai. API ka kharch input aur output tokens dono ki tadaad ke mutabiq hota hai.

3. **Tool:** Aik function jo AI worker ko koi specific kaam karne ki ability deta hai, jaise categories lookup karna.

4. **Agent Loop:** Woh repeating process jahan model request karta hai, code tools execute karta hai aur result model ko wapas deta hai. Hamara worker model ka final jawab milne, 5-turn limit ya $0.05 cost limit reach hone par loop rok deta hai.

5. **MCP Server:** Aik standard interface jo AI clients ko tools aur resources provide karta hai.

6. **AI Worker:** Aik controlled AI system jo model aur tools ki madad se specific kaam karta hai, har result ka kharch track karta hai, permissions follow karta hai, results validate karta hai aur sensitive actions se pehle human approval leta hai.

## What I did

Real API run kiya, tool calls aur token costs trace kiye, recorded response banaya aur replay tests add kiye. 13/13 tests pass kiye aur turn cap failure test bhi kiya.

## Dr. Gilsdorf rounds

Tiny worker, graded by Claude:

- Round 1: correctness 8/10, safety 9.5/10, clarity 9.5/10. Evidence: 13 of 13 tests pass with no key, one real run stopped for the answer at $0.0002189, no key in any saved file, and an API error is saved without its message. Missing: after a failed tool, a guessed category was still reported as an answer.
- Round 2: correctness 9/10, safety 9.5/10, clarity 9.5/10. Evidence: 14 of 14 tests pass, and an answer after a failed tool is now held back. The real run was made before this change. Gap left: if the model never calls the tool, its answer is still accepted.

## What I would do differently

Shuru mein hi tool failure aur turn limit ke edge cases test karunga.

## Practice

Practice: 11 of 11 (1 D, 2 C, 3 A, 4 B, 5 C D, 6 B, 7 A, 8 C, 9 D, 10 A, 11 B)
Missed: none

## Reflection

- What I learned: Tool use aur final response alag model turns hain. Conversation aur tool results dobara bhejne se input tokens aur cost barh sakti hai.
- What was hard, and how I got past it: Turn cap tor kar test karne par 3 tests fail hue. Code theek karke dobara tests pass kiye.
- What I will learn next on my own: API error handling, retry strategies aur reliable tool-calling workflows.
