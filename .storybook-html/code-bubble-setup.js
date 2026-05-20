import { CodeBubble } from 'code-bubble';
import packageJson from '../package.json';

(async () => {
  async function fetchLibData(url) {
    const baseUrl = window.location.host.includes('localhost') ? '' : window.location.pathname;
    const path = (baseUrl + url).replace('/iframe.html', '');

    try {
      const response = await fetch(path); // Make the request
      return await response.text(); // Extract JSON data
    } catch (error) {
      console.error('Error fetching data:', url, error);
      return ''; // Handle the error gracefully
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
          })[framework] || '',
      },
    },
    sandboxConfig: {
      /** StackBlitz sandbox configuration */
      stackBlitz: {
        html: {
          project: {
            title: 'Fluent UI - HTML',
            description: 'A live demo of components in Fluent Charm',
            files: {
              'libs/fui/index.js': await fetchLibData('/html/index.js'),
              'libs/fui/theme.css':
                (await fetchLibData('/theme.css')) +
                (await fetchLibData('/reset.css')) +
                (await fetchLibData('/utility-classes.css')),
            },
          },
          exampleTemplate: {
            fileName: 'index.html',
            template: `<!DOCTYPE html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8" />
    <title>Charm Fluent - HTML</title>
    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
    <link rel="stylesheet" href="libs/fui/theme.css">
    <script type="module" src="libs/fui/index.js"></script>
  </head>

  <body>
    %example%
  </body>
</html>`,
          },
        },
        jsx: {
          project: {
            title: 'Fluent UI - React',
            description: 'A live demo of components in Fluent Charm',
            files: {
              'libs/fui/dist/react/index.js': await fetchLibData('/react/index.js'),
              'libs/fui/dist/react/index.d.ts': await fetchLibData('/react/index.d.ts'),
              'libs/fui/themes/fluent/theme.css':
                (await fetchLibData('/theme.css')) +
                (await fetchLibData('/reset.css')) +
                (await fetchLibData('/utility-classes.css')),
              'src/index.tsx': `import { createRoot } from "react-dom/client";
import App from "./App";
import './styles.css';
import '@charm-ux/fui/themes/fluent/theme.css'

const rootElement = createRoot(document.getElementById("root"));
rootElement.render(<App />);`,
              'libs/fui/package.json': `{
  "name": "@charm-ux/fui",
  "version": "${packageJson.version}",
  "description": "A live demo of components in Fluent Charm",
  "main": "index.js"
}`,
              'package.json': `{
  "name": "react-sandbox",
  "version": "1.0.0",
  "main": "src/index.tsx",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@charm-ux/fui": "file:./libs/fui"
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
