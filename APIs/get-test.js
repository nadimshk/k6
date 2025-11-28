import http from 'k6/http';
import { sleep } from 'k6';
import { checkResponse } from '../utils/checkResponse.js';
import { loadCSVData, getRandomData } from '../data/csvHandler.js';


export const options = {
    vus: 1,
    duration: '30s',
    thresholds: {
        http_req_duration: ['p(90)<3000'],
        http_req_failed: ['rate<0.1'],
    },
};

const testData = loadCSVData('testData.csv');

export function getPet() {
    const petData = getRandomData(testData);
    const petId = petData.petId;

    const getPetUrl = `https://petstore.swagger.io/v2/pet/${petId}`;
    const response = http.get(getPetUrl, {
        headers: {
            'Content-Type': 'application/json',
        },
    });

    checkResponse(response, `GET Pet ${petId}`);

    if (response.status === 200) {
        console.log(`Successfully fetched pet: ${JSON.parse(response.body).name}`);
    }
}

export default function () {
    getPet();
    sleep(1);
}
