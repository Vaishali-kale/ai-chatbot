const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

exports.handler = async (event) => {
  // Test GET request
  if (event.httpMethod === "GET") {
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: "Gemini backend is working!",
      }),
    };
  }

  // Chat POST request
  if (event.httpMethod === "POST") {
    try {
      const body = JSON.parse(event.body || "{}");
      const message = body.message;

      if (!message) {
        return {
          statusCode: 400,
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            error: "Message is required",
          }),
        };
      }

      console.log("User:", message);

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: message,
      });

      console.log("AI:", response.text);

      return {
        statusCode: 200,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reply: response.text,
        }),
      };

    } catch (error) {
      console.error("Gemini Error:", error);

      return {
        statusCode: 500,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          error: error.message || "AI request failed",
        }),
      };
    }
  }

  return {
    statusCode: 405,
    body: JSON.stringify({
      error: "Method not allowed",
    }),
  };
};