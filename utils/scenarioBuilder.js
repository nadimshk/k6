import { EXECUTION_MODE, VUS, ITERATIONS, DURATION, POST_START_TIME } from './config.js';


export function getScenarioConfig() {
    if (EXECUTION_MODE === 'duration') {
        return {
            get_pets: {
                executor: 'constant-vus',
                exec: 'runGetTest',
                vus: VUS,
                duration: DURATION,
                tags: { test_type: 'get' },
            },
            create_pets: {
                executor: 'constant-vus',
                exec: 'runPostTest',
                vus: VUS,
                duration: DURATION,
                startTime: POST_START_TIME,
                tags: { test_type: 'post' },
            },
        };
    } else {

        return {
            get_pets: {
                executor: 'per-vu-iterations',
                exec: 'runGetTest',
                vus: VUS,
                iterations: ITERATIONS,
                tags: { test_type: 'get' },
            },
            create_pets: {
                executor: 'per-vu-iterations',
                exec: 'runPostTest',
                vus: VUS,
                iterations: ITERATIONS,
                startTime: POST_START_TIME,
                tags: { test_type: 'post' },
            },
        };
    }
}
