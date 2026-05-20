/** @arg {import('plop').NodePlopAPI} plop */

export default function (plop) {
  plop.setHelper('dashToTitle', text => {
    const titleCase = plop.getHelper('titleCase');
    return titleCase(text.replace(/-/g, ' '));
  });

  plop.setGenerator('component', {
    description: 'generate a new component',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Please enter your component name in kebab-case (e.g. button-group)',
        default: '',
      },
    ],
    actions: function (data) {
      const basename = data?.name;
      if (
        // Must only contain alphanumeric characters and dashes
        !/[a-z0-9-]+/.test(basename) ||
        // Must start with a letter
        !/^[a-z]/.test(basename) ||
        // Must not end in a dash
        basename.endsWith('-')
      ) {
        console.log(
          'The name must only contain alphanumeric characters and dashes, start with a letter, and not end in a dash. Please try again.'
        );
        return [];
      }

      const corePackage = `src/components/{{kebabCase name}}`;

      return [
        {
          type: 'add',
          skipIfExists: true,
          path: `${corePackage}/{{kebabCase name}}.ts`,
          templateFile: 'plop-templates/component.ts.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${corePackage}/{{kebabCase name}}.styles.ts`,
          templateFile: 'plop-templates/component.styles.ts.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${corePackage}/{{kebabCase name}}.test.ts`,
          templateFile: 'plop-templates/component.test.ts.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${corePackage}/{{kebabCase name}}.test-harness.ts`,
          templateFile: 'plop-templates/component.test-harness.ts.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${corePackage}/{{kebabCase name}}.mdx`,
          templateFile: 'plop-templates/component.docs.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${corePackage}/{{kebabCase name}}.html.stories.ts`,
          templateFile: 'plop-templates/component.html.stories.ts.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${corePackage}/index.ts`,
          templateFile: 'plop-templates/component.scope.ts.hbs',
        },
        {
          type: 'append',
          path: `src/components/index.ts`,
          separator: '',
          template: `export * from './{{kebabCase name}}/{{kebabCase name}}.js';`,
        },
      ];
    },
  });
}
