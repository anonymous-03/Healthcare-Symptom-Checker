const express = require('express');
const router = express.Router();
const Query = require('../models/query.js');
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

router.post('/analyze', async (req, res) => {
  const { symptoms } = req.body;

  if (!symptoms) return res.status(400).json({ error: "Symptoms are required" });

  try {
    // Optimized Prompt for Gemini 3.1
    const optimizedPrompt = `
    Role: Medical Educational Assistant.
    Task: Analyze the following symptoms and provide educational insights.
    
    Symptoms: "${symptoms}"

    Constraints:
    1. Do not provide a definitive diagnosis.
    2. Provide a list of "Possible Conditions".
    3. Provide "Recommended Next Steps" (e.g., specific specialist to visit).
    4. Include a mandatory "Medical Disclaimer".
    5. Format the response as a valid JSON object with keys: "conditions", "nextSteps", and "disclaimer".

    Output Format:
    {
      "conditions": ["Condition 1", "Condition 2"],
      "nextSteps": ["Step 1", "Step 2"],
      "disclaimer": "..."
    }
  `;;

    // Define JSON Schema for Structured Output
    const responseSchema = {
      type: "object",
      properties: {
        conditions: { type: "array", items: { type: "string" } },
        nextSteps: { type: "array", items: { type: "string" } },
        disclaimer: { type: "string" }
      },
      required: ["conditions", "nextSteps", "disclaimer"]
    };

    // const model = ai.models.get("gemini-3-flash-preview");
    // console.log(model)
    const result = await ai.models.generateContent({
      model:"gemini-3-flash-preview",
      contents: [{ role: "user", parts: [{ text: optimizedPrompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    });

    const analysis = JSON.parse(result.text);
    console.log(analysis)
    // Save to MongoDB
    const newQuery = new Query({ symptoms, analysis });
    await newQuery.save();

    res.json(analysis);
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Failed to analyze symptoms" });
  }
});

module.exports = router;