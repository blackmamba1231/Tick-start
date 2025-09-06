require("dotenv").config();
import OpenAI from "openai";

const client = new OpenAI();

const stream = await client.responses.create({
    model: "gpt-4o-mini",
    input: [
        {
            role: "user",
            content: "Give me the code for a simple todo list app. Make it in HTMl file and CSS file",
        },
    ],
    stream: true,
});
 
for await (const event of stream) {
    console.log(event);
}
