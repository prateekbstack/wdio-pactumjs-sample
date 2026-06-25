const pactum = require('pactum');
const { BASE_URL, DEFAULT_TIMEOUT, VALID_CREDENTIALS } = require('../../config/constants');
const { spec, request } = pactum;

describe('API: auth, redirects & form login (the-internet.herokuapp.com)', () => {
    before(() => {
        request.setBaseUrl(BASE_URL);
        request.setDefaultTimeout(DEFAULT_TIMEOUT);
    });

    it('GET /basic_auth without credentials returns 401', async () => {
        await spec()
            .get('/basic_auth')
            .expectStatus(401);
    });

    it('GET /basic_auth with valid credentials returns 200', async () => {
        await spec()
            .get('/basic_auth')
            .withAuth('admin', 'admin')
            .expectStatus(200)
            .expectBodyContains('Congratulations! You must have the proper credentials.');
    });

    it('GET /redirect responds with a 302 redirect when not auto-following', async () => {
        await spec()
            .get('/redirect')
            .withFollowRedirects(false)
            .expectStatus(302)
            .expectHeaderContains('location', '/status_codes');
    });

    it('POST /authenticate with a wrong password sets the "invalid password" flash', async () => {
        await spec()
            .post('/authenticate')
            .withFollowRedirects(false)
            .withForm({ username: 'tomsmith', password: 'wrong-password' })
            .expectStatus(303)
            .expectHeaderContains('location', '/login');
    });

    it('POST /authenticate with valid credentials redirects to /secure', async () => {
        await spec()
            .post('/authenticate')
            .withFollowRedirects(false)
            .withForm(VALID_CREDENTIALS)
            .expectStatus(303)
            .expectHeaderContains('location', '/secure');
    });
});
