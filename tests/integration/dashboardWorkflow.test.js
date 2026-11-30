const request = require("supertest");
const path = require("path");
const app = require("../../server");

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

            await agent
                .post("/api/member")
                .field(
                    "applicationId",
                    applicationId
                )
                .field(
                    "fullName",
                    "Member One"
                )
                .field(
                    "nationality",
                    "British"
                )
                .field(
                    "earnings",
                    "100"
                )
                .field(
                    "reEnteringUk",
                    "No"
                )
                .attach(
                    "passport",
                    path.resolve(
                        __dirname,
                        "../fixtures/test-passport.png"
                    )
                );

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