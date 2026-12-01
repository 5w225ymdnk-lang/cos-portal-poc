const request = require("supertest");
const path = require("path");
const app = require("../../server");

function addValidMember(requestBuilder, name = "Member One") {
    return requestBuilder
        .field("fullName", name)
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
        .field("reEnteringUk", "No")
        .field("travelNotes", "")

        .field("showCount", "1")
        .field("earnings", "100")

        .field("jobTitle", "Guitarist");
}

describe("Dashboard Workflow", () => {

    test(
        "dashboard displays application progress and member counts",
        async () => {

            const agent = request.agent(app);

            const loginResponse = await agent
                .post("/api/login")
                .send({
                    username: "admin",
                    password: "admin"
                });

            expect(loginResponse.statusCode)
                .toBe(200);

            const applicationResponse =
                await agent
                    .post("/api/application")
                    .send({
                        bandName: "Dashboard Test Band",
                        contactName: "John Smith",
                        contactEmail: "john@test.com",
                        memberCount: 2,
                        venueList: "London"
                    });

            const applicationId =
                applicationResponse.body.data.applicationId;

            const memberResponse =
                await addValidMember(
                    agent
                        .post("/api/member")
                        .field(
                            "applicationId",
                            applicationId
                        ),
                    "Member One"
                )
                    .attach(
                        "passport",
                        path.resolve(
                            __dirname,
                            "../fixtures/test-passport.png"
                        )
                    );

            expect(memberResponse.statusCode)
                .toBe(200);

            const dashboardResponse =
                await agent
                    .get("/api/dashboard");

            expect(
                dashboardResponse.statusCode
            ).toBe(200);

            expect(
                dashboardResponse.body.length
            ).toBeGreaterThan(0);

            const application =
                dashboardResponse.body.find(
                    item =>
                        item.applicationId ===
                        applicationId
                );

            expect(application)
                .toBeTruthy();

            expect(application.bandName)
                .toBe(
                    "Dashboard Test Band"
                );

            expect(
                application.addedMembers
            ).toBe(1);

            expect(application.status)
                .toBe("In Progress");

            expect(application.progress)
                .toBe(50);

        }
    );

});