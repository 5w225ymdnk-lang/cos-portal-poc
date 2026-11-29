const request = require("supertest");
const path = require("path");
const app = require("../../server");

describe("Application Status Updates", () => {

  test("application moves from Draft to In Progress", async () => {

    const applicationResponse = await request(app)
      .post("/api/application")
      .send({
        bandName: "Test Band",
        contactName: "John Smith",
        contactEmail: "john@test.com",
        memberCount: 2,
        venueList: "London"
      });

    const applicationId =
      applicationResponse.body.data.applicationId;

    let application = await request(app)
      .get(`/api/application/${applicationId}`);

    expect(application.body.data.status)
      .toBe("Draft");

    await request(app)
      .post("/api/member")
      .field("applicationId", applicationId)
      .field("fullName", "Member One")
      .field("nationality", "British")
      .field("earnings", "100")
      .field("reEnteringUk", "No")
      .attach(
        "passport",
        path.resolve(
          __dirname,
          "../fixtures/test-passport.png"
        )
      );

    application = await request(app)
      .get(`/api/application/${applicationId}`);

    expect(application.body.data.status)
      .toBe("In Progress");

  });

});

test("application auto-submits when member target reached", async () => {

  const applicationResponse = await request(app)
    .post("/api/application")
    .send({
      bandName: "Test Band",
      contactName: "John Smith",
      contactEmail: "john@test.com",
      memberCount: 1,
      venueList: "London"
    });

  const applicationId =
    applicationResponse.body.data.applicationId;

  await request(app)
    .post("/api/member")
    .field("applicationId", applicationId)
    .field("fullName", "Member One")
    .field("nationality", "British")
    .field("earnings", "100")
    .field("reEnteringUk", "No")
    .attach(
      "passport",
      path.resolve(
        __dirname,
        "../fixtures/test-passport.png"
      )
    );

  const application = await request(app)
    .get(`/api/application/${applicationId}`);

  expect(application.body.data.status)
    .toBe("Submitted");

});