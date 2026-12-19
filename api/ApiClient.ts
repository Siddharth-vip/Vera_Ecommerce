
import {
  APIRequestContext,
  APIResponse
} from '@playwright/test';

export class ApiClient {

  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  // GET request
  async get(
    endpoint: string,
    options?: Parameters<APIRequestContext['get']>[1]
  ): Promise<APIResponse> {
    return await this.request.get(endpoint, options);
  }

  // POST request
  async post(
    endpoint: string,
    options?: Parameters<APIRequestContext['post']>[1]
  ): Promise<APIResponse> {
    return await this.request.post(endpoint, options);
  }

  // PUT request
  async put(
    endpoint: string,
    options?: Parameters<APIRequestContext['put']>[1]
  ): Promise<APIResponse> {
    return await this.request.put(endpoint, options);
  }

  // PATCH request
  async patch(
    endpoint: string,
    options?: Parameters<APIRequestContext['patch']>[1]
  ): Promise<APIResponse> {
    return await this.request.patch(endpoint, options);
  }

  // DELETE request
  async delete(
    endpoint: string,
    options?: Parameters<APIRequestContext['delete']>[1]
  ): Promise<APIResponse> {
    return await this.request.delete(endpoint, options);
  }

}
