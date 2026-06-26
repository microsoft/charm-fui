import { typeParserPlugin, getTsProgram } from '@wc-toolkit/type-parser';
import { cemSorterPlugin } from '@wc-toolkit/cem-sorter';
import { jsxTypesPlugin } from '@wc-toolkit/jsx-types';
import { lazyLoaderPlugin } from '@wc-toolkit/lazy-loader';
import { reactWrapperPlugin } from '@wc-toolkit/react-wrappers';
import { customElementVsCodePlugin } from 'custom-element-vs-code-integration';
import { customElementJetBrainsPlugin } from 'custom-element-jet-brains-integration';
import { customElementSolidJsPlugin } from 'custom-element-solidjs-integration';
import { customElementJsxPlugin } from 'custom-element-jsx-integration';
import { customElementVuejsPlugin } from 'custom-element-vuejs-integration';
import { customElementSveltePlugin } from 'custom-element-svelte-integration';
import { cemInheritancePlugin } from 'custom-elements-manifest-inheritance';
import { customJSDocTagsPlugin } from 'cem-plugin-custom-jsdoc-tags';
import { customEsLintRuleGeneratorPlugin } from 'custom-element-eslint-rule-generator';
import { cemDeprecatorPlugin } from 'custom-elements-manifest-deprecator';
import coreCEM from '@charm-ux/core/custom-elements.json' assert { type: 'json' };

export default {
  exclude: [
    '**/*.performance.ts',
    '**/*.stories.ts',
    '**/*.styles.ts',
    '**/*.test.ts',
    '**/*.test-harness.ts',
    '**/index.ts',
    '**/types.ts',
  ],
  globs: ['src/components/**/*.ts', 'src/base/**/*.ts'],
  litelement: true,
  packagejson: true,
  plugins: [
    cemSorterPlugin({}),
    typeParserPlugin({ parseObjectTypes: 'partial', parseParameters: true }),
    cemInheritancePlugin({ externalManifests: [coreCEM] }),
    cemDeprecatorPlugin(),
    customElementVsCodePlugin(),
    customElementJetBrainsPlugin(),
    jsxTypesPlugin({
      componentTypePath: name => `./react/${name}.d.ts`,
      stronglyTypedEvents: true,
    }),
    reactWrapperPlugin({
      modulePath: (_, tagName) => `../dist/components/${tagName.replace('fui-', '')}/index.js`,
      stronglyTypedEvents: true,
    }),
    customElementSolidJsPlugin({
      outdir: 'types',
      fileName: 'custom-element-solidjs.d.ts',
      modulePath: (_, tagName) => `../dist/components/${tagName.replace('fui-', '')}/${tagName.replace('fui-', '')}.js`,
    }),
    customElementJsxPlugin({
      outdir: 'types',
      modulePath: (_, tagName) => `../dist/components/${tagName.replace('fui-', '')}/${tagName.replace('fui-', '')}.js`,
    }),
    customElementVuejsPlugin({
      outdir: 'types',
      fileName: 'custom-element-vuejs.d.ts',
      modulePath: (_, tagName) => `../dist/components/${tagName.replace('fui-', '')}/${tagName.replace('fui-', '')}.js`,
    }),
    customElementSveltePlugin({
      outdir: 'types',
      fileName: 'custom-element-svelte.d.ts',
      modulePath: (_, tagName) => `../dist/components/${tagName.replace('fui-', '')}/${tagName.replace('fui-', '')}.js`,
    }),
    lazyLoaderPlugin({
      outdir: 'cdn',
      importPathTemplate: (_, tagName) =>
        `../dist/components/${tagName.replace('fui-', '')}/${tagName.replace('fui-', '')}.js`,
    }),

    customJSDocTagsPlugin({
      tags: {
        since: {},
        figma: {},
        dependency: {
          mappedName: 'dependencies',
          isArray: true,
        },
      },
    }),
    customEsLintRuleGeneratorPlugin({
      outdir: 'eslint',
    }),
  ],
  overrideModuleCreation: ({ ts, globs }) => {
    const program = getTsProgram(ts, globs, 'tsconfig.json');
    return program
      .getSourceFiles()
      .filter(sf => globs.find(glob => sf.fileName.includes(glob)))
      .map(sf => {
        // Normalize fileName to relative path for consistent package paths
        const relativeFileName = sf.fileName.includes('src/')
          ? sf.fileName.substring(sf.fileName.indexOf('src/'))
          : sf.fileName;
        return {
          ...sf,
          fileName: relativeFileName,
        };
      });
  },
};
