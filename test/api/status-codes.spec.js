const pactum = require('pactum');
const { BASE_URL, DEFAULT_TIMEOUT } = require('../../config/constants');
const { spec, request } = pactum;

describe('API: status codes (the-internet.herokuapp.com)', () => {
    before(() => {
        request.setBaseUrl(BASE_URL);
        request.setDefaultTimeout(DEFAULT_TIMEOUT);
    });

    it('GET / returns 200 and the landing page', async () => {
        await spec()
            .get('/')
            .expectStatus(200)
            .expectHeaderContains('content-type', 'text/html')
            .expectBodyContains('Welcome to the-internet');
    });

    it('GET /status_codes/200 returns 200', async () => {
        await spec()
            .get('/status_codes/200')
            .expectStatus(200);
    });

    it('GET /status_codes/404 returns 404', async () => {
        await spec()
            .get('/status_codes/404')
            .expectStatus(404);
    });

    it('GET /status_codes/500 returns 500', async () => {
        await spec()
            .get('/status_codes/500')
            .expectStatus(500);
    });

    it('GET an unknown path returns 404', async () => {
        await spec()
            .get('/this-page-does-not-exist')
            .expectStatus(404);
    });
});
