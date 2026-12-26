<h1 align="center">SoularSystem</h1>
<p align="center">
  <img src="assets/banner.svg" alt="SoularSystem banner: a mental wellness app with a personal 3D emotional solar system" width="100%">
</p>
<p align="center">
  <a href="https://github.com/Lebyy/soularsystem/blob/master/package.json"><img alt="Next.js 15.5.4" src="https://img.shields.io/badge/Next.js-15.5.4-black?style=for-the-badge&logo=nextdotjs&logoColor=white"></a>
  <a href="https://github.com/Lebyy/soularsystem/blob/master/package.json"><img alt="React 19.1" src="https://img.shields.io/badge/React-19.1-61dafb?style=for-the-badge&logo=react&logoColor=black"></a>
  <a href="https://github.com/Lebyy/soularsystem/blob/master/package.json"><img alt="Three.js" src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white"></a>
  <a href="https://github.com/Lebyy/soularsystem/blob/master/package.json"><img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white"></a>
</p>

SoularSystem is a mental wellness web app built with Next.js. It pairs a voice check-in flow with AI analysis and a personal 3D solar system view.

## 🧭 How it works

<p align="center">
  <img src="assets/flow.svg" alt="Flow: Bland AI calls feed call sessions, then AI analysis and persona data, then the 3D universe visualization." width="100%">
</p>

The Bland AI call flow creates call sessions. AI analysis and persona routes turn those sessions into records, and the universe view renders them as a 3D solar system.

## 🖥 Screens

- `/` is the landing page with Clerk sign-in.
- `/dashboard` holds the call and persona tools.
- `/universe` renders the 3D universe view.

## ⚙️ Setup

```sh
npm install
npm run dev
```

Configure Bland AI with [BLAND_AI_SETUP.md](BLAND_AI_SETUP.md) and the call webhook with [WEBHOOK_SETUP.md](WEBHOOK_SETUP.md).

The source reads `BLAND_AI_API_KEY`, `OPENAI_API_KEY`, `MONGODB_URI`, `WEBHOOK_URL`, and `NEXT_PUBLIC_BLAND_AI_API_KEY` from the environment.

## 🧱 Stack

Next.js, React, TypeScript, Three.js with react-three-fiber, Clerk, MongoDB with Mongoose, Bland AI, OpenAI, and Tailwind CSS.

## 🔗 Links

- [GitHub repository](https://github.com/Lebyy/soularsystem)

No license is declared in this repository.
