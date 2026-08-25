const path = require('path');

module.exports = {
  // .cjs because "type": "module" in package.json makes .js files ESM by default —
  // this one CLI-internal file must stay CommonJS since Node loads it via require().
  'config': path.resolve('src', 'config', 'sequelize-cli.config.cjs'),
  'models-path': path.resolve('src', 'models'),
  'seeders-path': path.resolve('src', 'seeders'),
  'migrations-path': path.resolve('src', 'migrations'),
};


