const { BASE_URL } = require('./config/constants');

exports.config = {
    //
    // ====================
    // Runner Configuration
    // ====================
    runner: 'local',

    //
    // ==================
    // Specify Test Files
    // ==================
    // UI specs only. API specs live under test/api and are run with Mocha (see package.json).
    specs: [
        './test/specs/**/*.js'
    ],
    exclude: [],

    //
    // ============
    // Capabilities
    // ============
    maxInstances: 1,
    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            // Run headless in CI. Comment out the next line to watch the browser locally.
            args: ['--headless=new', '--disable-gpu', '--window-size=1280,800', '--no-sandbox']
        }
    }],

    //
    // ===================
    // Test Configurations
    // ===================
    logLevel: 'info',
    bail: 0,
    baseUrl: BASE_URL,
    waitforTimeout: 15000,
    connectionRetryTimeout: 60000,
    connectionRetryCount: 2,

    framework: 'mocha',
    reporters: ['spec'],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
        // Retry once to absorb the occasional flakiness of the public demo site.
        retries: 1
    }
};
