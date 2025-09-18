# The Quiz Bank

## Instructions

We are going to build a quiz bank! In short, a webapp where users can
- create quizzes
- list all existing quizzes
- view an individual quiz
- remove a quiz

Thus, this is only about managing quizzes. Answering quizzes etc. is outside of this scope!

The quiz model definition can be found in `src/types/quiz.ts`. In short, a quiz has a name, description and a set of questions. Questions can be of two types:
- Open-ended question: a question that accepts a free-text answer
- Closed-ended question: a question with options that can be picked when answering

### Hints
- Use components from Vuetify, eg. buttons, list and input fields
- Use a store from pinia for data you want to "persist". See the `Counter`-component for an example.
- Application routes are managed from "the router", located in `src/router/index.ts`

### Resources
- Defining Vue components: https://vuejs.org/api/sfc-script-setup.html
- Ready-made components from Vuetify (such as buttons, input fields etc): https://vuetifyjs.com/en/components/all/
- Vue-router: https://router.vuejs.org/
- Pinia (state management): https://pinia.vuejs.org/core-concepts/#setup-stores

## Getting Started

### Install NodeJS
Install Node.js 24, eg. using [nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

### Install pnpm
The project uses `pnpm` as package manager by default. To install `pnpm`, follow the installation instructions [here](https://pnpm.io/installation).

### IDE
If you are using Intellij, make sure the following plugins are installed: JavaScript and TypeScript, Vue.js.
For VSCode, install "Vue - Offical extension".

### Run the development server
`pnpm dev`
