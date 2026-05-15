import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
const TEST_EMAIL = __ENV.TEST_EMAIL || 'perfspike@example.com';
const TEST_PASSWORD = __ENV.TEST_PASSWORD || 'password123';
const TEST_NAME = __ENV.TEST_NAME || 'Performance Spike User';
const PRELOAD_ITEMS = Number(__ENV.PRELOAD_ITEMS || 100);

export const options = {
  scenarios: {
    spike_test: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '10s', target: 20 },
        { duration: '10s', target: 200 },
        { duration: '20s', target: 200 },
        { duration: '10s', target: 20 },
        { duration: '10s', target: 0 }
      ]
    }
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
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

  for (let i = 0; i < PRELOAD_ITEMS; i++) {
    http.post(`${BASE_URL}/api/items`, JSON.stringify({
      name: `Spike Item ${i}`,
      quantity: (i % 5) + 1,
      category: 'Spike'
    }), authHeaders(token));
  }

  return { token };
}

export default function (data) {
  const res = http.get(`${BASE_URL}/api/items`, authHeaders(data.token));

  check(res, {
    'spike GET /api/items status is 200': (r) => r.status === 200,
    'spike GET /api/items returns array': (r) => {
      try {
        return Array.isArray(r.json());
      } catch {
        return false;
      }
    }
  });

  sleep(0.5);
}