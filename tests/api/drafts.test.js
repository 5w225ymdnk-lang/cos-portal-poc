const request = require("supertest");
const app = require("../../server");

describe("Draft Applications API", () => {

  test("creates a draft application", async () => {

    const response = await request(app)
      .post("/api/application/draft")
      .send({
        bandName: "Test Band",
        contactName: "John Smith",
        contactEmail: "john@test.com",
        memberCount: 4,
        venueList: "London"
      });

    expect(response.statusCode).toBe(200);

    expect(response.body.success).toBe(true);

    expect(
      response.body.data.applicationId
    ).toMatch(/^DRAFT-/);

    expect(
      response.body.data.accessToken
    ).toBeDefined();

  });

});

test("creates draft with empty payload", async () => {

  const response = await request(app)
    .post("/api/application/draft")
    .send({});

  expect(response.statusCode).toBe(200);

  expect(response.body.success).toBe(true);

  expect(
    response.body.data.applicationId
  ).toMatch(/^DRAFT-/);

  expect(
    response.body.data.accessToken
  ).toBeDefined();

});

test("retrieves created draft", async () => {

  const createResponse = await request(app)
    .post("/api/application/draft")
    .send({
      bandName: "Retrieval Test"
    });

  const applicationId =
    createResponse.body.data.applicationId;

  const getResponse = await request(app)
    .get(`/api/application/${applicationId}`);

  expect(getResponse.statusCode).toBe(200);

  expect(
    getResponse.body.success
  ).toBe(true);

  expect(
    getResponse.body.data.applicationId
  ).toBe(applicationId);

});