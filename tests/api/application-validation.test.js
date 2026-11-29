const request = require("supertest");
const app = require("../../server");

describe("Application Validation", () => {

  test("rejects empty payload", async () => {

    const response = await request(app)
      .post("/api/application")
      .send({});

    expect(response.statusCode).toBe(400);

  });

  test("rejects missing band name", async () => {

    const response = await request(app)
      .post("/api/application")
      .send({
        contactName: "John",
        contactEmail: "john@test.com",
        memberCount: 4,
        venueList: "London"
      });

    expect(response.statusCode).toBe(400);

  });

  test("rejects missing contact name", async () => {

    const response = await request(app)
      .post("/api/application")
      .send({
        bandName: "Test Band",
        contactEmail: "john@test.com",
        memberCount: 4,
        venueList: "London"
      });

    expect(response.statusCode).toBe(400);

  });

  test("rejects missing contact email", async () => {

    const response = await request(app)
      .post("/api/application")
      .send({
        bandName: "Test Band",
        contactName: "John",
        memberCount: 4,
        venueList: "London"
      });

    expect(response.statusCode).toBe(400);

  });

  test("rejects missing venue list", async () => {

    const response = await request(app)
      .post("/api/application")
      .send({
        bandName: "Test Band",
        contactName: "John",
        contactEmail: "john@test.com",
        memberCount: 4
      });

    expect(response.statusCode).toBe(400);

  });

});