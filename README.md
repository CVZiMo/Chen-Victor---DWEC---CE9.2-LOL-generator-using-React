# LOL Generator - React + TypeScript

## Author

**Víctor Chen**

## Assignment

**CE9.2 - LOL Generator using React**

**Subject:** DWEC

## Description

LOL Generator is a web application developed using React, TypeScript and Vite.

The application uses the JokeAPI to retrieve random jokes divided into two parts: a setup and a punchline.

Users can request a new joke by clicking the "Get Joke" button. The first part of the joke is displayed, and the punchline remains hidden until the user clicks "Reveal Punchline".

After revealing the punchline, a random GIF is displayed to make the experience more entertaining.

The application also includes error handling to display a message and a GIF if the API request fails.

### Technologies used

- React
- TypeScript
- Vite
- CSS
- JokeAPI

### Project structure

The project follows the Atomic Design principles to organize reusable components.

- **Atoms:** Basic components, such as buttons.
- **Molecules:** Components that combine smaller elements, such as the joke result.
- **Organisms:** Larger components that manage the main application functionality.

API requests are separated into a dedicated service file inside the `services` directory.

## Installation and execution

### Requirements

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/jeatzr/lol-generator-react.git
```

Navigate to the project directory:

```bash
cd lol-generator-react
```

Install the dependencies:

```bash
npm install
```

### Run the development server

Start the Vite development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### Build the project

To generate the production version:

```bash
npm run build
```

## Links

- **GitHub Repository:** https://github.com/CVZiMo/Chen-Victor---DWEC---CE9.2-LOL-generator-using-React
- **GitHub Pages:** https://cvzimo.github.io/Chen-Victor---DWEC---CE9.2-LOL-generator-using-React/