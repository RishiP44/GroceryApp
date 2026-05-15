import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
const TEST_EMAIL = __ENV.TEST_EMAIL || 'perfwrite@example.com';
const TEST_PASSWORD = __ENV.TEST_PASSWORD || 'password123';
const TEST_NAME = __ENV.TEST_NAME || 'Performance Writer';

export const options = {
  scenarios: {
    write_load: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '20s', target: 10 },
        { duration: '30s', target: 30 },
        { duration: '30s', target: 50 },
        { duration: '20s', target: 0 }
      ]
    }
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<200', 'avg<200'],
    checks: ['rate>0.99']
  }
};

function authHeaders(token) {
  return {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  };
}

export function setup() {
  const registerRes = http.post(`${BASE_URL}/api/auth/register`, JSON.stringify({
    name: TEST_NAME,
    email: TEST_EMAIL,
    password: TEST_PASSWORD
  }), {
    headers: { 'Content-Type': 'application/json' }
  });

  if (registerRes.status !== 201 && registerRes.status !== 409) {
    throw new Error(`Setup register failed: ${registerRes.status} ${registerRes.body}`);
  }

  const loginRes = http.post(`${BASE_URL}/api/auth/login`, JSON.stringify({
    email: TEST_EMAIL,
    password: TEST_PASSWORD
  }), {
    headers: { 'Content-Type': 'application/json' }
  });

  if (loginRes.status !== 200) {
    throw new Error(`Setup login failed: ${loginRes.status} ${loginRes.body}`);
  }

  const token = loginRes.json('token');
  if (!token) {
    throw new Error('Setup login returned no token');
  }

  return { token };
}

export default function (data) {
  const uniqueId = `${__VU}-${__ITER}-${Date.now()}`;

  const payload = JSON.stringify({
    name: `LoadTest Item ${uniqueId}`,
    quantity: (__ITER % 5) + 1,
    category: 'Performance'
  });

  const res = http.post(`${BASE_URL}/api/items`, payload, authHeaders(data.token));

  check(res, {
    'POST /api/items status is 201': (r) => r.status === 201,
    'POST /api/items returns created item': (r) => {
      try {
        return !!r.json('id');
      } catch {
        return false;
      }
    }
  });

  sleep(1);
}