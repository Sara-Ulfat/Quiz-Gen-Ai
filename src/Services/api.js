
import Groq from "groq-sdk";

const groq = new Groq({ 
  apiKey: import.meta.env.VITE_GROQ_API_KEY, // use the .even file
  dangerouslyAllowBrowser: true 
});

export async function generateQuiz(language, difficulty,addQuestionArray) {
  const prompt = `Act as an Expert Technical Quiz Master.
You are generating a NEW question for: "${language }".
Difficulty Level: "${difficulty}".

STRICT RULES:
1. PREVIOUS QUESTIONS TO AVOID: ${JSON.stringify(addQuestionArray)}
2. You MUST NOT repeat any question from the list above.
3. You MUST strictly maintain the difficulty level as "${difficulty}".
4. You MUST strictly generate the question in the topic "${language}".
5. Return ONLY a valid JSON array containing one new question. No backticks, no markdown, no explanation.

OUTPUT FORMAT:
[{"question": "Your new unique question here?", "options": ["Option1", "Option2", "Option3", "Option4"], "correctAnswer": "Option1"}]`
  try {
    const response = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.9,
    });

    let rawContent = response.choices[0].message.content.trim();

    // Markdown cleaning
    rawContent = rawContent.replace(/```json/g, "").replace(/```/g, "").trim();

    // JSON extraction (ye logic tab kaam aata hai agar AI extra text likh de)
    const startIndex = rawContent.indexOf('[');
    const endIndex = rawContent.lastIndexOf(']');
    
    if (startIndex === -1 || endIndex === -1) {
      throw new Error("AI did not return a valid JSON array");
    }

    const jsonString = rawContent.substring(startIndex, endIndex + 1);
    
    // Parse
    return JSON.parse(jsonString);

  } catch (error) {
    console.error("Quiz Generation Failed:", error);
    throw new Error("Failed to generate or parse quiz");
  }
}
