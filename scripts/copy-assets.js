import fs from 'fs';
import path from 'path';

function copyTheme() {
  fs.copyFileSync(path.resolve('./dist/themes/fluent/theme.css'), path.resolve('public/theme.css'));
  fs.copyFileSync(path.resolve('./dist/themes/fluent/reset.css'), path.resolve('public/reset.css'));
  fs.copyFileSync(path.resolve('./dist/themes/fluent/utility-classes.css'), path.resolve('public/utility-classes.css'));
}

copyTheme();
