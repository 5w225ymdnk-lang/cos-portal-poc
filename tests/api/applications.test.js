const request = require("supertest");
const app = require("../../server");

describe("Authentication API", () => {

  test("login succeeds with admin credentials", async () => {

    const response = await request(app)
      .post("/api/login")
      .send({
        username: "admin",
        password: "admin"
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);

  });

});

test("creates application", async () => {

  const response = await request(app)
    .post("/api/application")
    .send({
      bandName: "Metallica",
      contactName: "James",
      contactEmail: "james@test.com",
      memberCount: 4,
      venueList: "London"
    });

  expect(response.statusCode).toBe(200);

  expect(response.body.success)
    .toBe(true);

  expect(
    response.body.data.applicationId
  ).toBeDefined();

});

test("rejects invalid email", async () => {

  const response = await request(app)
    .post("/api/application")
    .send({
      bandName: "Metallica",
      contactName: "James",
      contactEmail: "not-an-email",
      memberCount: 4,
      venueList: "London"
    });

  expect(response.statusCode).toBe(400);

});

test("requires mandatory fields", async () => {

  const response = await request(app)
    .post("/api/application")
    .send({});

  expect(response.statusCode).toBe(400);

});