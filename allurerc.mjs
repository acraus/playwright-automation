export default {
  name: 'Automation Exercise — Playwright',
  output: './allure-report',
  plugins: {
    awesome: {
      options: {
        reportName: 'Automation Exercise — TC01–TC19',
        singleFile: true,
        reportLanguage: 'en',
      },
    },
  },
};
