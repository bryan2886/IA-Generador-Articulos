import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

//Configuracion de dotevn
dotenv.config();

//Configurar express

const app = express();
app.use(cors());// no tener un cruce de dominios
app.use(express.json())


//Crear cliente de openIA
const client = new OpenAI({
    baseUrl: process.env.API_URL,
    apiKey: process.env.API_KEY
});

//Crear endpoint

app.get("/pruebas",(req,res)=>{

    return res.json(message,"hola que tal")
});

app.post("/generate",async(req,res)=>{
    const{tags}= req.body

    if(!tags || !Array.isArray(tags) || tags.length === 0){
        return res.status(400).json({error:"debe enciar un array de tagas"});
    }

    try{
            //Pront sistema
            const systemPrompt =  `Eres un experto en crear texto cortos y 
            atractivos para redes sociales.

            Genera Solo un texto coherente, natural y de máximo 255 
            caracteres usando como inspiracion las eiquetas que te pasará el usuario.

            Nunca des explicaciones, saludos, ni pidas mas informacion, no se debe notar que eres una IA.

            Responde exclusivamente el texto
            `

            //Pront Usuario
            const userPrompt = `Crea un texto con estas tags: ${tags.join(", ")}`;

            //Llamada a la IA

            const completion  = await  client.chat.completions.create({
                model:process.env.MODEL,
                messages:[
                    {role:"system",content:systemPrompt},
                    {role:"user",content:userPrompt}
                ]
            });

            //Extraer texto de la IA
            let text = completion.choices[0].message.content.trim();
            return res.json({ text });


        }catch(error){
            console.log(error)
            return res.status(500).json({
                error: "Error al generar el texto",
                datails: error.message
            })
        }
})

app.listen(3000,()=>console.log("servidor funcionando en http://localhost:3000"));