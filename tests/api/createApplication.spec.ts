import { test, expect } from "@playwright/test";
import { ApiClient } from "../../helpers/apiClient";
import { buildApplication, ServiceType } from "../../helpers/applicationBuilder";

const serviceTypes: ServiceType[] = ["leasing", "leaseback"];

for (const serviceType of serviceTypes) {
  test(`Create application: ${serviceType}`, async ({ request }) => {
    const api = new ApiClient(request);
    const payload = buildApplication(serviceType);

    const response = await api.createApplication(payload);

    expect(response.data.applicationId).toBeDefined();
    expect(response.data.applicationToken).toBeDefined();
    expect(response.data.clientId).toBeDefined();
    expect(response.data.vehicleId).toBeDefined();
  });
}
