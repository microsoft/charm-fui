import { CodeBubble } from 'code-bubble';
import packageJson from '../package.json';

(async () => {
  async function fetchLibData(url) {
    const baseUrl = window.location.host.includes('localhost') ? '' : window.location.host + window.location.pathname;

    try {
      const response = await fetch(baseUrl + url); // Make the request
      return await response.text(); // Extract JSON data
    } catch (error) {
      console.error('Error fetching data:', url, error);
      return null; // Handle the error gracefully
    }
  }

  /** @type { import('code-bubble').CodeBubbleConfig } */
  new CodeBubble({
    sandbox: 'stackblitz',
    component: {
      frameworkButtons: {
        label: framework =>
          ({
            html: 'HTML',
            jsx: 'React',
          })[framework] || framework,
      },
    },
    sandboxConfig: {
      /** StackBlitz sandbox configuration */
      stackBlitz: {
        html: {
          project: {
            title: 'CUI UI - HTML',
            description: 'A live demo of components in CUI Charm',
            files: {
              'libs/cui/index.js': (await fetchLibData('/html/index.js')) || '',
              'libs/cui/theme.css': (await fetchLibData('/theme.css')) || '',
            },
          },
          exampleTemplate: {
            fileName: 'index.html',
            template: `<!DOCTYPE html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8" />
    <title>Charm C+E - HTML</title>
    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
    <link rel="stylesheet" href="libs/cui/theme.css">
    <script type="module" src="libs/cui/index.js"></script>
  </head>

  <body>
    %example%
  </body>
</html>`,
          },
        },
        jsx: {
          project: {
            title: 'CUI UI - React',
            description: 'A live demo of components in CUI Charm',
            files: {
              'libs/cui/react/index.js': (await fetchLibData('/react/index.js')) || '',
              'libs/cui/react/index.d.ts': (await fetchLibData('/react/index.d.ts')) || '',
              'libs/cui/themes/cui/theme.css': (await fetchLibData('/theme.css')) || '',
              'src/index.tsx': `import { createRoot } from "react-dom/client";
import App from "./App";
import './styles.css';
import '@charm-ux/cui/themes/cui/theme.css'

const rootElement = createRoot(document.getElementById("root"));
rootElement.render(<App />);`,
              'libs/cui/package.json': `{
  "name": "@charm-ux/cui",
  "version": "${packageJson.version}",
  "description": "A live demo of components in CUI Charm",
  "main": "index.js"
}`,
              'package.json': `{
  "name": "react-sandbox",
  "version": "1.0.0",
  "main": "src/index.tsx",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@charm-ux/cui": "file:./libs/cui"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@typescript-eslint/eslint-plugin": "^7.15.0",
    "@typescript-eslint/parser": "^7.15.0",
    "@vitejs/plugin-react": "^4.3.1",
    "eslint": "^8.57.0",
    "eslint-plugin-react-hooks": "^4.6.2",
    "eslint-plugin-react-refresh": "^0.4.7",
    "typescript": "^5.2.2",
    "vite": "^5.3.2"
  }
}`,
            },
          },
          exampleTemplate: {
            fileName: 'src/App.tsx',
            template: `%example%`,
          },
        },
      },
    },
  });
})();
