// Built-in (local) module example:
const os = require("os");

// Third-party module from npm:
const yargs = require("yargs");

// Custom modules:
const calc = require("./lib/calculator");
const logger = require("./lib/logger");

// ---- Print registration number (REQUIRED) ----
// Replace the placeholder with your real reg number or pass via env: REG_NO=ABC node index.js ...
const REG_NO = process.env.REG_NO || "BD/2025/TC3/159";
console.log("Registration Number:", REG_NO);

// Show we actually used a built-in module (os):
console.log("Running on:", os.platform(), os.release());

// CLI using yargs
yargs
  .scriptName("calc")
  .usage("$0 <cmd> [numA] [numB]")
  .command("add <a> <b>", "Add two numbers", {}, (argv) => {
    const result = calc.add(Number(argv.a), Number(argv.b));
    logger.log(`add ${argv.a} ${argv.b} = ${result}`);
    console.log(result);
  })
  .command("sub <a> <b>", "Subtract b from a", {}, (argv) => {
    const result = calc.sub(Number(argv.a), Number(argv.b));
    logger.log(`sub ${argv.a} ${argv.b} = ${result}`);
    console.log(result);
  })
  .command("mul <a> <b>", "Multiply two numbers", {}, (argv) => {
    const result = calc.mul(Number(argv.a), Number(argv.b));
    logger.log(`mul ${argv.a} ${argv.b} = ${result}`);
    console.log(result);
  })
  .command("div <a> <b>", "Divide a by b", {}, (argv) => {
    const result = calc.div(Number(argv.a), Number(argv.b));
    logger.log(`div ${argv.a} ${argv.b} = ${result}`);
    console.log(result);
  })
  .command("pow <a> <b>", "a raised to power b", {}, (argv) => {
    const result = calc.pow(Number(argv.a), Number(argv.b));
    logger.log(`pow ${argv.a} ${argv.b} = ${result}`);
    console.log(result);
  })
  .demandCommand(1)
  .help()
  .argv;
