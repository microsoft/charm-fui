import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import process from 'node:process';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const compilerOptions = { moduleResolution: ts.ModuleResolutionKind.Bundler };
let temporaryDirectory;
let packedPackageDirectory;
let manifest;

before(() => {
  temporaryDirectory = realpathSync(mkdtempSync(join(tmpdir(), 'fui-package-exports-')));
  assert.ok(process.env.npm_execpath, 'Run this regression with pnpm test:package');
  const packageManager = process.env.npm_execpath;
  const isJavaScript = /\.[cm]?js$/i.test(packageManager);
  execFileSync(
    isJavaScript ? process.execPath : packageManager,
    [...(isJavaScript ? [packageManager] : []), 'pack', '--pack-destination', temporaryDirectory],
    {
      cwd: packageRoot,
      env: { ...process.env, npm_config_ignore_scripts: 'true' },
      stdio: 'pipe',
    }
  );
  const archives = readdirSync(temporaryDirectory).filter(file => file.endsWith('.tgz'));
  assert.equal(archives.length, 1, 'Packing should produce exactly one archive');
  packedPackageDirectory = join(temporaryDirectory, 'node_modules', '@charm-ux', 'fui');
  mkdirSync(packedPackageDirectory, { recursive: true });
  execFileSync('tar', ['-xz', '--strip-components=1'], {
    cwd: packedPackageDirectory,
    input: readFileSync(join(temporaryDirectory, archives[0])),
  });
  manifest = JSON.parse(readFileSync(join(packedPackageDirectory, 'package.json'), 'utf8'));
});

after(() => {
  if (temporaryDirectory) {
    rmSync(temporaryDirectory, { recursive: true, force: true });
  }
});

function exportTargets(value) {
  if (typeof value === 'string') {
    return [value];
  }
  return value === null ? [] : Object.values(value).flatMap(exportTargets);
}

test('every explicit non-wildcard export target is a file in the packed package', () => {
  for (const [subpath, value] of Object.entries(manifest.exports)) {
    if (subpath.includes('*')) {
      continue;
    }
    for (const target of exportTargets(value)) {
      if (!target.includes('*')) {
        assert.ok(target.startsWith('./'), `${subpath}: expected a relative package target`);
        assert.doesNotThrow(
          () => readFileSync(resolve(packedPackageDirectory, target)),
          `${subpath}: ${target} is missing from the packed package`
        );
      }
    }
  }
});

test('React entrypoints resolve from a packed ESM consumer', () => {
  const entries = [
    ['react', 'index.js'],
    ['dist/react', 'index.js'],
    ['react/FluentButton.js', 'FluentButton.js'],
    ['dist/react/FluentButton.js', 'FluentButton.js'],
  ];
  const resolved = JSON.parse(
    execFileSync(
      process.execPath,
      [
        '--input-type=module',
        '--eval',
        `console.log(JSON.stringify(${JSON.stringify(entries)}.map(([path]) => import.meta.resolve('@charm-ux/fui/' + path))))`,
      ],
      { cwd: temporaryDirectory, encoding: 'utf8' }
    )
  );
  for (const [index, url] of resolved.entries()) {
    const target = fileURLToPath(url);
    const [subpath, filename] = entries[index];
    assert.equal(target, join(packedPackageDirectory, 'react', filename));
    assert.doesNotThrow(() => readFileSync(target), `${subpath} must resolve to a packaged file`);
  }
});

test('React and JSX declarations resolve from a packed TypeScript consumer', () => {
  const consumer = join(temporaryDirectory, 'consumer.tsx');
  for (const [subpath, target] of [
    ['react', 'react/index.d.ts'],
    ['dist/react', 'react/index.d.ts'],
    ['react/FluentButton.js', 'react/FluentButton.d.ts'],
    ['dist/react/FluentButton.js', 'react/FluentButton.d.ts'],
    ['custom-elements-jsx.d.ts', 'custom-element-jsx.d.ts'],
  ]) {
    const result = ts.resolveModuleName(`@charm-ux/fui/${subpath}`, consumer, compilerOptions, ts.sys);
    assert.ok(result.resolvedModule, `${subpath} must resolve from the packed consumer`);
    assert.equal(
      realpathSync.native(result.resolvedModule.resolvedFileName),
      realpathSync.native(join(packedPackageDirectory, target))
    );
  }
  const require = createRequire(consumer);
  assert.match(readFileSync(require.resolve('@charm-ux/fui/custom-elements-jsx.d.ts'), 'utf8'), /namespace JSX/);
});

test('packed generated React and JSX files keep valid relative imports', () => {
  const files = [
    join(packedPackageDirectory, 'custom-element-jsx.d.ts'),
    ...readdirSync(join(packedPackageDirectory, 'react'))
      .filter(file => file.endsWith('.js') || file.endsWith('.d.ts'))
      .map(file => join(packedPackageDirectory, 'react', file)),
  ];
  for (const file of files) {
    for (const imported of ts.preProcessFile(readFileSync(file, 'utf8'), true).importedFiles) {
      if (!imported.fileName.startsWith('.')) {
        continue;
      }
      if (file.endsWith('.d.ts')) {
        const result = ts.resolveModuleName(imported.fileName, file, compilerOptions, ts.sys);
        assert.ok(result.resolvedModule, `${file}: cannot resolve ${imported.fileName}`);
      } else {
        assert.doesNotThrow(
          () => readFileSync(resolve(dirname(file), imported.fileName)),
          `${file}: cannot resolve ${imported.fileName}`
        );
      }
    }
  }
});
