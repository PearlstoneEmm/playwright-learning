import { APIRequestContext, APIResponse } from "@playwright/test";

export class ApiUtils{

    readonly request: APIRequestContext;
    readonly baseURL = 'https://jsonplaceholder.typicode.com'

    constructor(request: APIRequestContext){
        this.request = request;
    }

    async getEndPoint(endpoint: string) {
        return this.request.get(`${this.baseURL}${endpoint}`);
    }

    async postEndPoint(endpoint: string, data: object) {
        return await this.request.post(`${this.baseURL}${endpoint}`,{
            data: data,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }

    async DeleteEndPoint(endpoint: string) {
        return await this.request.delete(`${this.baseURL}${endpoint}`);
    }
}

