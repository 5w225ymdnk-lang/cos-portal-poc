const request = require("supertest");
const app = require("../../server");

describe("Application Email Validation", () => {

  test("rejects invalid email", async () => {

    const response = await request(app)
      .post("/api/application")
      .send({
        bandName: "Test Band",
        contactName: "John",
        contactEmail: "not-an-email",
        memberCount: 4,
        venueList: "London"
      });

    expect(response.statusCode).toBe(400);

    expect(response.body.success)
      .toBe(false);

  });

  test("accepts valid email", async () => {

    const response = await request(app)
      .post("/api/application")
      .send({
        bandName: "Test Band",
        contactName: "John",
        contactEmail: "john@test.com",
        memberCount: 4,
        venueList: "London"
      });

    expect(response.statusCode).toBe(200);

  });

});