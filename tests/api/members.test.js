const request = require("supertest");
const app = require("../../server");
const path = require("path");

describe("Member Validation", () => {

  const validMemberFields = requestBuilder =>
    requestBuilder
      .field("fullName", "John Smith")
      .field("nationality", "British")

      .field("dateOfBirth", "1980-01-01")
      .field("gender", "Male")

      .field("passportNumber", "123456789")
      .field("passportIssueDate", "2020-01-01")
      .field("passportExpiry", "2030-01-01")
      .field("issuingCountry", "United Kingdom")

      .field("placeOfBirth", "London")
      .field("countryOfBirth", "United Kingdom")

      .field("homeAddress", "1 Test Street")

      .field("firstEntryDate", "2027-01-01")
      .field("finalExitDate", "2027-02-01")

      .field("travellingFromIreland", "No")

      .field("showCount", "1")
      .field("earnings", "100")

      .field("jobTitle", "Guitarist");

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

    const response = await validMemberFields(
      request(app)
        .post("/api/member")
        .field("applicationId", "TEST-1")
    )
      .field("reEnteringUk", "No")
      .field("travelNotes", "")
      .field("earnings", "-10");

    expect(response.statusCode).toBe(400);

    expect(response.body.success).toBe(false);

    expect(response.body.error)
      .toBe("Invalid earnings amount");

  });

  test("requires passport upload", async () => {

    const response = await validMemberFields(
      request(app)
        .post("/api/member")
        .field("applicationId", "TEST-1")
    )
      .field("reEnteringUk", "No")
      .field("travelNotes", "");

    expect(response.statusCode).toBe(400);

    expect(response.body.success).toBe(false);

    expect(response.body.error)
      .toBe("Passport upload is required");

  });

  test("requires travel notes when re-entering UK", async () => {

    const response = await validMemberFields(
      request(app)
        .post("/api/member")
        .field("applicationId", "TEST-1")
    )
      .field("reEnteringUk", "Yes")
      .field("travelNotes", "")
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

    const response = await validMemberFields(
      request(app)
        .post("/api/member")
        .field("applicationId", applicationId)
    )
      .field("reEnteringUk", "No")
      .field("travelNotes", "")
      .attach(
        "passport",
        path.resolve(
          __dirname,
          "../fixtures/test-passport.png"
        )
      );

    expect(response.statusCode)
      .toBe(200);

    expect(response.body.success)
      .toBe(true);

  });

});