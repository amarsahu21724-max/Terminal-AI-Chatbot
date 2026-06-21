const askGroq = require("../services/groq");
const askGemini = require("../services/gemini");

async function generateResponse(model, prompt) {
  try {
    if (model === "groq") {
      return await askGroq(prompt);
    }

    return await askGemini(prompt);
  } catch (error) {
      console.log("\nPrimary Model Failed.");
      console.log(error.message);

    try {
      if (model === "groq") {
        console.log("Switching to Gemini...");
        return await askGemini(prompt);
      }

      console.log("Switching to Groq...");
      return await askGroq(prompt);
    } catch (fallbackError) {
      throw new Error(
        "Both models failed. Please try again later."
      );
    }
  }
}

module.exports = generateResponse;