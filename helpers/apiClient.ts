import { APIRequestContext, expect } from "@playwright/test";

const API_KEY = "87T70bxxKbyWMGFe";

export class ApiClient {
  constructor(private request: APIRequestContext) {}

  async createApplication(payload: unknown) {
    const response = await this.request.post("/api/v1/web/applications/create", {
      headers: {
        "Api-Key": API_KEY,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      data: payload,
    });

    const status = response.status();
    const text = await response.text();

    expect([200, 201], text).toContain(status);

    return JSON.parse(text);
  }
}
