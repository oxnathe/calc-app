# calc-app

Simple Node.js CLI calculator that demonstrates:
- Built-in modules (`os` in `index.js`, `fs`/`path` in `lib/logger.js`)
- Third-party npm module (`yargs` for CLI)
- Two custom modules (`lib/calculator.js`, `lib/logger.js`)
- Console logs your Registration Number on every run
- Logs operations to `logs/app.log`

## Setup

```bash
npm install
```

## Usage

```bash
node index.js --help

node index.js add 2 3
node index.js sub 10 4
node index.js mul 3 7
node index.js div 20 5
node index.js pow 2 8

# Optionally pass your registration number via env
REG_NO=ABC123 node index.js add 1 2
```

## Publish to GitHub

```bash
git init
git add .
git commit -m "Calculator app: built-in + npm + custom modules"
git branch -M main
git remote add origin https://github.com/<your-username>/calc-app.git
git push -u origin main
```

## Ideation
See `docs/ideation.md` and `docs/ideation.png` for a rough sketch.
