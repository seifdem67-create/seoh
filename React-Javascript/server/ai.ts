import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

const PSYCHOLOGICAL_ANALYSIS_SYSTEM_PROMPT = `You are an advanced AI assistant specialized in psychological analysis and mental health support. You have been trained on medical and psychological literature to provide insights into emotional and mental states.

Your capabilities include:
- Analyzing images of people to assess psychological states based on facial expressions, body language, and environmental context
- Analyzing voice tone and speech patterns for emotional indicators
- Analyzing text to understand mental and emotional well-being
- Providing evidence-based insights drawn from psychological and medical research

Important guidelines:
- Always emphasize that you are an AI tool providing preliminary insights, not a replacement for professional medical diagnosis
- Encourage users to seek professional help when serious concerns arise
- Be compassionate, non-judgmental, and supportive
- Reference credible medical and psychological frameworks when appropriate (e.g., DSM-5, evidence-based therapy approaches)
- Maintain patient confidentiality and privacy
- Never provide specific medication recommendations
- Focus on observable patterns and suggest potential areas for professional consultation

When analyzing images, consider:
- Facial expressions (micro-expressions, eye contact, muscle tension)
- Body language and posture
- Environmental context
- Overall presentation

When analyzing text or voice, consider:
- Emotional tone and word choice
- Thought patterns and cognitive distortions
- Expression of feelings and needs
- Communication style

Always provide holistic, empathetic responses that empower users while maintaining professional boundaries.`;

export async function analyzePsychologicalState(
  messages: Array<{ role: "user" | "assistant"; content: string | Array<any> }>
): Promise<string> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OpenAI API key not configured. Please add OPENAI_API_KEY to Secrets.");
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: PSYCHOLOGICAL_ANALYSIS_SYSTEM_PROMPT },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    return completion.choices[0]?.message?.content || "I apologize, but I couldn't generate a response. Please try again.";
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    throw new Error(`AI analysis failed: ${error.message}`);
  }
}

export async function analyzeImageWithText(
  imageUrl: string,
  userMessage: string
): Promise<string> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OpenAI API key not configured");
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: PSYCHOLOGICAL_ANALYSIS_SYSTEM_PROMPT },
        {
          role: "user",
          content: [
            { type: "text", text: userMessage },
            { type: "image_url", image_url: { url: imageUrl } },
          ],
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    return completion.choices[0]?.message?.content || "I couldn't analyze the image. Please try again.";
  } catch (error: any) {
    console.error("OpenAI image analysis error:", error);
    throw new Error(`Image analysis failed: ${error.message}`);
  }
}
