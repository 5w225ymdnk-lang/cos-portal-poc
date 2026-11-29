const request = require("supertest");
const app = require("../../server");
const path = require("path");

describe("Member Validation", () => {

  test("requires full name", async () => {

    const response = await request(app)
      .post("/api/member")
      .field("applicationId", "TEST-1")
      .field("nationality", "British");

    expect(response.statusCode).toBe(400);

    expect(response.body.success).toBe(false);

    expect(response.body.error)
      .toBe("Full name is required");

  });

  test("requires nationality", async () => {

    const response = await request(app)
      .post("/api/member")
      .field("applicationId", "TEST-1")
      .field("fullName", "John Smith");

    expect(response.statusCode).toBe(400);

    expect(response.body.success).toBe(false);

    expect(response.body.error)
      .toBe("Nationality is required");

  });

  test("rejects negative earnings", async () => {

    const response = await request(app)
      .post("/api/member")
      .field("applicationId", "TEST-1")
      .field("fullName", "John Smith")
      .field("nationality", "British")
      .field("earnings", "-10");

    expect(response.statusCode).toBe(400);

    expect(response.body.success).toBe(false);

    expect(response.body.error)
      .toBe("Invalid earnings amount");

  });

  test("requires passport upload", async () => {

    const response = await request(app)
      .post("/api/member")
      .field("applicationId", "TEST-1")
      .field("fullName", "John Smith")
      .field("nationality", "British")
      .field("earnings", "100");

    expect(response.statusCode).toBe(400);

    expect(response.body.success).toBe(false);

    expect(response.body.error)
      .toBe("Passport upload is required");

  });

  test("requires travel notes when re-entering UK", async () => {

    const response = await request(app)
        .post("/api/member")
        .field("applicationId", "TEST-1")
        .field("fullName", "John Smith")
        .field("nationality", "British")
        .field("earnings", "100")
        .field("reEnteringUk", "Yes")
        .attach(
        "passport",
        path.resolve(
            __dirname,
            "../fixtures/test-passport.png"
        )
        );

    expect(response.statusCode).toBe(400);

    expect(response.body.error)
        .toBe("Additional travel dates are required");

    });
  
  test("creates member successfully", async () => {

    // Create application first

    const applicationResponse = await request(app)
        .post("/api/application")
        .send({
        bandName: "Test Band",
        contactName: "John Smith",
        contactEmail: "john@test.com",
        memberCount: 2,
        venueList: "London"
        });

    expect(applicationResponse.statusCode)
        .toBe(200);

    const applicationId =
        applicationResponse.body.data.applicationId;

    // Create member

    const response = await request(app)
        .post("/api/member")
        .field("applicationId", applicationId)
        .field("fullName", "Member One")
        .field("nationality", "British")
        .field("earnings", "100")
        .field("jobTitle", "Guitarist")
        .field("reEnteringUk", "No")
        .field("travellingFromIreland", "No")
        .attach(
        "passport",
        path.resolve(
            __dirname,
            "../fixtures/test-passport.png"
        )
        );
    console.log(response.body);

    expect(response.statusCode)
        .toBe(200);

    expect(response.body.success)
        .toBe(true);

    });

});
