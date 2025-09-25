# Rough Ideation (Sketch)

Goal: Minimal CLI calculator that proves:
- Built-in module: `os` in index.js plus `fs/path` in logger.js
- Third-party: `yargs` for CLI parsing
- Custom modules: `lib/calculator.js`, `lib/logger.js`
- Console.log registration number on every run
- Easy to run + easy to grade

Quick ASCII sketch:

      +-------------------------+
      |        index.js         |
      |  - prints REG_NO        |
      |  - uses os              |
      |  - yargs routes cmds    |
      |        |       \        |
      |        v        v        |
      |  calculator   logger     |
      | (math ops)  (fs append)  |
      +-------------------------+

Flow:
User runs: `node index.js add 2 3`
 -> yargs parses -> calculator.add -> logger.log -> prints result

A quick visual sketch is also saved here as `ideation.png`.
(Feel free to replace it with a photo of your pen/pencil notes for full marks.)
