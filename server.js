import express from "express";
import cors from "cors";
import { Groq } from "groq-sdk";

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({
apiKey: process.env.GROQ_API_KEY
});

app.post("/ai", async (req,res)=>{

try{

const userMessage = req.body.message;

const chatCompletion = await groq.chat.completions.create({

model:"openai/gpt-oss-120b",

messages:[
{
role:"system",
content:"You are SmartAppointmentAI, an assistant that helps users book, cancel, and check appointments."
},
{
role:"user",
content:userMessage
}
],

temperature:0.5

});

const reply = chatCompletion.choices[0].message.content;

res.json({reply});

}catch(error){

res.status(500).json({
error:"AI request failed"
});

}

});

app.listen(3000, ()=>{
console.log("Server running on http://localhost:3000");
});