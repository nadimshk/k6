import http from 'k6/http';
import { sleep } from 'k6';
import { checkResponse } from '../utils/checkResponse.js';
import { loadCSVData, getRandomData } from '../data/csvHandler.js';


export const options = {
    vus: 1,
    duration: '20s',
    thresholds: {
        http_req_duration: ['p(90)<3000'],
        http_req_failed: ['rate<0.1'],
    },
};

const testData = loadCSVData('testData.csv');

export function createPet() {
    const petData = getRandomData(testData);

    const payload = JSON.stringify({
        id: 0,
        name: petData.petName,
        status: petData.status,
        category: {
            id: 1,
            name: 'Dogs'
        },
        photoUrls: ['https://example.com/photo.jpg'],
        tags: [
            {
                id: 1,
                name: 'tag1'
            }
        ]
    });

    const postPetUrl = 'https://petstore.swagger.io/v2/pet';
    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const response = http.post(postPetUrl, payload, params);

    checkResponse(response, `POST Create Pet ${petData.petName}`);

    if (response.status === 200) {
        const createdPet = JSON.parse(response.body);
        console.log(`Successfully created pet: ${createdPet.name} with ID: ${createdPet.id}`);
    }
}

export default function () {
    createPet();
    sleep(1);
}
