import "dotenv/config";

import Express, { response } from 'express';
import type{ Request, Response, } from 'express';

const app = Express();
const PORT = process.env.PORT || 3000;

//////THIS IS THE CODE TO TEST THE OPENAI API, UNCOMMENT TO TEST/////////////

// import OpenAI from 'openai';

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY, // This is the default and can be omitted
// });

// const chatCompletion = await client.chat.completions.create({
//   messages: [{ role: 'user', content: 'Say this is a test' }],
//   model: 'gpt-4o',
// });



// import OpenAI from "openai";
// const client = new OpenAI();

// const response = await client.responses.create({
//   model: "text-davinci-003",
//   input: "Write a short bedtime story about a unicorn.",
// });

// console.log(response.output_text);


//////////THIS IS GEMIN API TEST CODE, UNCOMMENT TO TEST/////////////

// import { GoogleGenAI } from "@google/genai";

// const api_key=process.env.GEMIN_API_KEY
// const api = new GoogleGenAI({ apiKey: `${api_key}` });

// const geneationConfig={
//     model: 'gemini-3-flash-preview',
//     input: 'Tell me a short joke about programming.',
//     maxOutputTokens: 8192,
//     template: 'default',
//     topP: 0.9,
//     temperature: 0.7,
//     topK: 40,
//     responseMimeType: 'text/plain',
// }

// async function main() {
//   const response = await api.models.generateContent({
//     ...geneationConfig,
//     model: "gemini-3-flash-preview",
//     contents: "Explain how AI works in a few words",
//   });
//   console.log(response.text);
// }

// await main();


// const client = new GoogleGenAI({
//   apiKey: process.env.GEMIN_API_KEY || '',
// });

// const generationConfig = {
//   model: 'gemini-3-flash-preview',
//   input: 'Tell me a short joke about programming.',
// };

// async function run() {
//   const interaction = await client.interactions.create(generationConfig);

//   console.log(interaction?.outputs ||"No output");
// }

// await run();


// app.get('/', (req: Request, res: Response) => {
//     // res.send(chatCompletion);
// });

//////HUGGING FACE API TEST CODE, UNCOMMENT TO TEST/////////////

import fetch from 'node-fetch';

const HF_TOKEN = process.env.HF_API_KEY || "YOUR_TOKEN_HERE";



// async function run() {
//   const modelName = "gpt2"; // lightweight model that's readily available

//   const res = await fetch(`https://router.huggingface.co/models/models/${modelName}`, {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${HF_TOKEN}`,
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ inputs: "Explain Deep Learning in simple words" }),
//   });

//   if (!res.ok) {
//     const text = await res.text();
//     console.error("Error:", res.status, text);
//     return;
//   }

//   const data = await res.json();
//   console.log(data);
// }

// await run();


// async function query() {
//   const response = await fetch('http://127.0.0.1:8080/generate', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       'inputs': 'What is Deep Learning?',
//       'parameters': {
//         'max_new_tokens': 20
//       }
//     })
//   });

//   const data:any = await response.json(); // <- parse JSON
//   console.log(data.generated_text); // outputs the text
// }

// query();



// async function run() {
// const res = await fetch("http://127.0.0.1:8080/generate", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({
//     inputs: "What is Deep Learning?",
//     max_new_tokens: 50,
//   }),
// });
// const data = await res.json();
// console.log(data);
// }

// run();



app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
