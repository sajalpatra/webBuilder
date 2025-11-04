import { GoogleGenAI } from "@google/genai";
import readLine from "readline-sync";   
import dotenv from "dotenv";
dotenv.config();

const history=[];
const ai= new GoogleGenAI({apiKey: process.env.GOOGLE_GENAI_API_KEY});

async function generateResponse(userInput){
    history.push({role:"user",parts:[{text:userInput}]});
 const response =await ai.models.generateContent({
        model:"gemini-2.5-flash",
        system_instructions:"You are a helpful assistant.",
        contents:history,
    });
    history.push({role:"user",parts:[{text:response.text}]});
    console.log("AI: ",response.text);

}

async function main(){
const userInput=readLine.question("User: ");
await generateResponse(userInput);
main();
};
await main();