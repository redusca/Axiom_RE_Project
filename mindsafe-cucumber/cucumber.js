module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: ['features/step_definitions/**/*.js'],
    format: ['summary', 'progress', 'html:reports/report.html', 'json:reports/report.json'],
  },
};
