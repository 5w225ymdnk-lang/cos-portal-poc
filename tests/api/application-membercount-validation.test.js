const request = require("supertest");
const app = require("../../server");

describe("Application Member Count Validation", () => {

  test("rejects member count of 0", async () => {

    const response = await request(app)
      .post("/api/application")
      .send({
        bandName: "Test Band",
        contactName: "John",
        contactEmail: "john@test.com",
        memberCount: 0,
        venueList: "London"
      });

    expect(response.statusCode).toBe(400);

  });

  test("rejects negative member count", async () => {

    const response = await request(app)
      .post("/api/application")
      .send({
        bandName: "Test Band",
        contactName: "John",
        contactEmail: "john@test.com",
        memberCount: -1,
        venueList: "London"
      });

    expect(response.statusCode).toBe(400);

  });

  test("rejects member count over 500", async () => {

    const response = await request(app)
      .post("/api/application")
      .send({
        bandName: "Test Band",
        contactName: "John",
        contactEmail: "john@test.com",
        memberCount: 501,
        venueList: "London"
      });

    expect(response.statusCode).toBe(400);

  });

  test("accepts valid member count", async () => {

    const response = await request(app)
      .post("/api/application")
      .send({
        bandName: "Test Band",
        contactName: "John",
        contactEmail: "john@test.com",
        memberCount: 5,
        venueList: "London"
      });

    expect(response.statusCode).toBe(200);

  });

});