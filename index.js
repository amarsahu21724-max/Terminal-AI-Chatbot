require("dotenv").config();

const readline = require("readline");
const chalk = require("chalk");

const generateResponse = require("./utils/fallback");

let currentModel = "groq";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log(chalk.green("=== AI Terminal Chat ==="));
console.log(chalk.yellow("Commands:"));
console.log("/groq");
console.log("/gemini");
console.log("/help");
console.log("/clear");
console.log("/exit\n");

function askQuestion() {
  rl.question(
    chalk.cyan(`(${currentModel}) You: `),
    async (input) => {
      const text = input.trim();

      if (!text) {
        console.log(chalk.red("Input cannot be empty."));
        return askQuestion();
      }

      switch (text) {
        case "/groq":
          currentModel = "groq";
          console.log(
            chalk.green("Using Groq Model")
          );
          return askQuestion();

        case "/gemini":
          currentModel = "gemini";
          console.log(
            chalk.green("Using Gemini Model")
          );
          return askQuestion();

        case "/help":
          console.log(`
Commands:
/groq
/gemini
/clear
/help
/exit
          `);
          return askQuestion();

        case "/clear":
          console.clear();
          return askQuestion();

        case "/exit":
          console.log("Goodbye!");
          rl.close();
          return;
      }

      try {
        console.log(
          chalk.yellow("\nGenerating...\n")
        );

        const response =
          await generateResponse(
            currentModel,
            text
          );

        console.log(
          chalk.green("AI: "),
          response
        );
      } catch (error) {
        console.log(
          chalk.red(error.message)
        );
      }

      askQuestion();
    }
  );
}

askQuestion();