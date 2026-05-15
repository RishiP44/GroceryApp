import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
const TEST_EMAIL = __ENV.TEST_EMAIL || 'perfuser@example.com';
const TEST_PASSWORD = __ENV.TEST_PASSWORD || 'password123';
const TEST_NAME = __ENV.TEST_NAME || 'Performance User';

export const options = {
  scenarios: {
    login_load: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '20s', target: 20 },
        { duration: '30s', target: 50 },
        { duration: '30s', target: 100 },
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

export function setup() {
  const registerPayload = JSON.stringify({
    name: TEST_NAME,
    email: TEST_EMAIL,
    password: TEST_PASSWORD
  });

  const registerRes = http.post(`${BASE_URL}/api/auth/register`, registerPayload, {
    headers: { 'Content-Type': 'application/json' }
  });

  if (registerRes.status !== 201 && registerRes.status !== 409) {
    throw new Error(`Setup register failed: ${registerRes.status} ${registerRes.body}`);
  }
}

export default function () {
  const payload = JSON.stringify({
    email: TEST_EMAIL,
    password: TEST_PASSWORD
  });

  const res = http.post(`${BASE_URL}/api/auth/login`, payload, {
    headers: { 'Content-Type': 'application/json' }
  });

  check(res, {
    'login status is 200': (r) => r.status === 200,
    'login returns token': (r) => {
      try {
        return !!r.json('token');
      } catch {
        return false;
      }
    }
  });

  sleep(1);
}