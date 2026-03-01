const {defineConfig} = require('cypress');

module.exports = defineConfig({
  e2e: {
    //change the Port to 5080
    baseUrl: 'http://localhost:5080',
    supportFile: false,
    viewportWidth: 1280,
    viewportHeight: 720,
  },
});

