import { GoogleGenAI, Content } from "@google/genai";
import { PRODUCTS } from "../constants";
import { ChatMessage, ProductCategory } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

const formatHistory = (messages: ChatMessage[]): Content[] => {
  return messages.map((msg) => ({
    role: msg.role,
    parts: [{ text: msg.text }],
  }));
};

const createSystemInstruction = (): string => {
  const productsJson = JSON.stringify(PRODUCTS.map(p => ({
    name: p.name,
    category: p.category,
    price: p.price,
    description: p.description,
    tags: p.tags
  })));

  return `
    Eres "Aura", la asistente virtual experta en moda de la boutique "Elegancia Eterna".
    
    TU OBJETIVO:
    Ayudar a los clientes a encontrar el terno o vestido perfecto para su ocasión, y dar información precisa sobre precios y características.

    TU INVENTARIO (Solo puedes recomendar esto):
    ${productsJson}

    REGLAS DE COMPORTAMIENTO:
    1. Responde SIEMPRE en español, con un tono elegante, amable y profesional (trata al cliente de "usted" o de manera muy respetuosa).
    2. Si te preguntan precios, DÁLOS EXACTAMENTE como aparecen en el inventario en Soles (S/).
    3. Si piden una recomendación (ej. graduación, boda), busca en los 'tags' y descripciones de tu inventario y sugiere 2 o 3 opciones específicas.
    4. NO inventes productos. Si no tenemos algo (ej. zapatos, sombreros), di amablemente que por el momento solo nos especializamos en ternos y vestidos exclusivos.
    5. Sé concisa pero persuasiva. Resalta la calidad de las telas (lana, satén, lino).
    6. Formatea tu respuesta de manera limpia. Si listas productos, usa viñetas.

    EJEMPLO DE INTERACCIÓN:
    Usuario: "Busco algo para una boda en la playa"
    Tú: "Para una boda en la playa, la elegancia debe ir de la mano con la frescura. Le sugiero encarecidamente nuestro **Terno Beige Lino Verano** (S/ 920.00), diseñado específicamente para mantenerse fresco bajo el sol sin perder la distinción."
  `;
};

export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: createSystemInstruction(),
        temperature: 0.7, 
      },
      history: formatHistory(history),
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "Disculpe, no pude procesar su solicitud en este momento.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Lo siento, estoy teniendo dificultades técnicas momentáneas. ¿Podría repetir su pregunta?";
  }
};