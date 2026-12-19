import { HealthController } from './health.controller.js';

describe('HealthController', () => {
  it('zwraca status ok', () => {
    const result = new HealthController().check();

    expect(result.status).toBe('ok');
    expect(result.service).toBe('nawykly-api');
    expect(typeof result.uptime).toBe('number');
    expect(typeof result.timestamp).toBe('string');
  });
});
