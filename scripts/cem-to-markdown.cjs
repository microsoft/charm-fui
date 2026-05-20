import fs from 'fs';
import path from 'path';
import { customElementsManifestToMarkdown } from '@custom-elements-manifest/to-markdown' assert { type: 'json' };

const manifestPath = path.resolve(__dirname, '../custom-elements.json');

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));

for (const module of manifest.modules) {
  if (isComponent(module.path)) {
    const moduleManifest = createModuleManifest(manifest, module);

    const moduleMarkdown = customElementsManifestToMarkdown(moduleManifest);

    const readmePath = getReadmePath(module.path);

    fs.writeFileSync(readmePath, moduleMarkdown);
  }
}

function isComponent(componentPath) {
  return componentPath.startsWith('src/components/') && !componentPath.endsWith('index.ts');
}

function getReadmePath(modulePath) {
  let readmePath = modulePath.split('/');
  readmePath[readmePath.length - 1] = 'README.md';
  return path.resolve(__dirname, `../${readmePath.join('/')}`);
}

function createModuleManifest(rootManifest, module) {
  return { modules: [module], readme: rootManifest.readme, schemaVersion: rootManifest.schemaVersion };
}
