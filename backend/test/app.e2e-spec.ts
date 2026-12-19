import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/bootstrap.js';

describe('Nawykly API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health zwraca 200 i status ok', async () => {
    const response = await request(app.getHttpServer()).get('/health').expect(200);

    expect(response.body).toMatchObject({
      status: 'ok',
      service: 'nawykly-api',
    });
    expect(typeof response.body.timestamp).toBe('string');
  });

  it('GET /api/habits zwraca przykładową listę nawyków', async () => {
    const response = await request(app.getHttpServer()).get('/api/habits').expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0]).toMatchObject({
      id: 'hab_1',
      name: 'Poranna medytacja',
      color: '#AD5228',
    });
  });

  it('POST /api/auth/login zwraca przykładowy token i użytkownika', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email: 'aleks@example.com', password: 'bezpieczne-haslo' })
      .expect(200);

    expect(response.body).toMatchObject({
      accessToken: 'sample-jwt-token',
      user: {
        id: 'usr_1',
        email: 'aleks@example.com',
      },
    });
  });

  it('Swagger zawiera endpointy logowania, nawyków, znajomych, admina i płatności', async () => {
    const response = await request(app.getHttpServer()).get('/docs-json').expect(200);
    const paths = Object.keys(response.body.paths);

    expect(paths).toEqual(
      expect.arrayContaining([
        '/api/auth/login',
        '/api/habits',
        '/api/friends',
        '/api/admin/users',
        '/api/billing/subscription',
      ]),
    );
  });
});
