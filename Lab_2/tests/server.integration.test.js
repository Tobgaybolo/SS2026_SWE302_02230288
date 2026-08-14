const request = require('supertest');
const app = require('../src/server');

describe('Integration: login flow', () => {
  test('GET / renders the login page', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toMatch(/Student Login/);
  });

  test('POST /login with valid credentials redirects to dashboard', async () => {
    const res = await request(app)
      .post('/login')
      .type('form')
      .send({ studentId: '02230123', password: 'Passw0rd1' });
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/dashboard');
  });

  test('POST /login with invalid Student ID (R2) is rejected', async () => {
    const res = await request(app)
      .post('/login')
      .type('form')
      .send({ studentId: '123', password: 'Passw0rd1' });
    expect(res.status).toBe(200);
    expect(res.text).toMatch(/8 digits/);
  });

  test('POST /login with wrong password is rejected', async () => {
    const res = await request(app)
      .post('/login')
      .type('form')
      .send({ studentId: '02230123', password: 'WrongPass1' });
    expect(res.status).toBe(200);
    expect(res.text).toMatch(/Invalid Student ID or Password/);
  });

  test('GET /dashboard without a session redirects to login', async () => {
    const res = await request(app).get('/dashboard');
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('/');
  });
});
