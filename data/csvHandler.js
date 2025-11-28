import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';
import { SharedArray } from 'k6/data';



export function loadCSVData(fileName) {
    return new SharedArray(`${fileName}_data`, function () {
        const csvData = open(`../data/${fileName}`);
        return papaparse.parse(csvData, { header: true }).data;
    });
}


export function getRandomData(csvData) {
    const randomIndex = Math.floor(Math.random() * csvData.length);
    return csvData[randomIndex];
}



export function getDataByIndex(csvData, index) {
    return csvData[index % csvData.length];
}
