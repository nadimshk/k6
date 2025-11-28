import { sleep } from 'k6';
import { getPet } from '../APIs/get-test.js';
import { createPet } from '../APIs/post-test.js';
import { getScenarioConfig } from '../utils/scenarioBuilder.js';
import { generateReport } from '../utils/reportGenerator.js';

export const options = {
    scenarios: getScenarioConfig(),
    thresholds: {
        http_req_duration: ['p(90)<3000'],
        http_req_failed: ['rate<0.1'],
    },
};

export function runGetTest() {
    getPet();
    sleep(1);
}

export function runPostTest() {
    createPet();
    sleep(1);
}

export function handleSummary(data) {
    return generateReport(data);
}
