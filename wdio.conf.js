export const config = {
  runner: 'local',
  specs: ['./test/*.js'],
  maxInstances: 1, 
  capabilities: [{
    platformName: 'Android',
    'appium:deviceName': 'R9RWA01M87K',
    'appium:platformVersion': '15',
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'com.sec.android.app.popupcalculator',
    'appium:appActivity': 'com.sec.android.app.popupcalculator.Calculator',
    'appium:noReset': true
  }],
  logLevel: 'info',
  framework: 'mocha',
  reporters: ['spec', ['allure', {
    outputDir: 'allure-results',
    disableWebdriverStepsReporting: true,
    disableWebdriverScreenshotsReporting: false
  }]],
  hostname: 'localhost',
  port: 4723,
  path: '/',
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  },
  afterTest: async function (_, __, { passed }) {
    if (!passed) {
      await browser.takeScreenshot();
    }
  }
};
