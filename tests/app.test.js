const request = require('supertest');
const app = require('../app'); // path to your Express app

describe('Health endpoint', () => {
  test('GET /api/health returns status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

describe('Echo endpoint', () => {
  test('POST /api/echo with valid message', async () => {
    const res = await request(app)
      .post('/api/echo')
      .send({ message: 'hello' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ echo: 'hello' });
  });

  test('POST /api/echo with empty body returns error', async () => {
    const res = await request(app)
      .post('/api/echo')
      .send({});
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error', 'message required');
  });
});
