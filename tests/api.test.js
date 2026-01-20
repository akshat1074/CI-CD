const request = require('supertest');
const app = require('../src/index');

describe('API Endpoints', () => {
    it('GET /health should return 200 OK', async () => {
        const res = await request(app).get('/health');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('status', 'ok');
    });

    it('GET /status should return system stats', async () => {
        const res = await request(app).get('/status');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('uptime');
    });

    it('POST /predict should return mock prediction', async () => {
        const res = await request(app)
            .post('/predict')
            .send({ input: 'test-data' });
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('confidence');
    });
});
