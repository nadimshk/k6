import { check } from 'k6';


export function checkResponse(response, testName = 'API Call') {
  const checks = check(response, {
    [`${testName}: status is 2xx or 3xx`]: (r) => r.status >= 200 && r.status < 400,
    [`${testName}: response has body`]: (r) => r.body && r.body.length > 0,
    [`${testName}: response time < 3000ms`]: (r) => r.timings.duration < 3000,
  });

  if (!checks) {
    console.error(`${testName} failed - Status: ${response.status}`);
  }

  return checks;
}


