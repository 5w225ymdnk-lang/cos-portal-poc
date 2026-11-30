const request = require("supertest");
const path = require("path");
const app = require("../../server");

describe("Applicant Submission Workflow", () => {

    test(
        "application progresses from Draft to Submitted when all members are added",
        async () => {

            const applicationResponse =
                await request(app)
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

            let application =
                await request(app)
                    .get(
                        `/api/application/${applicationId}`
                    );

            expect(
                application.body.data.status
            ).toBe("Draft");

            await request(app)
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

            application =
                await request(app)
                    .get(
                        `/api/application/${applicationId}`
                    );

            expect(
                application.body.data.status
            ).toBe("In Progress");

            await request(app)
                .post("/api/member")
                .field(
                    "applicationId",
                    applicationId
                )
                .field(
                    "fullName",
                    "Member Two"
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

            application =
                await request(app)
                    .get(
                        `/api/application/${applicationId}`
                    );

            expect(
                application.body.data.status
            ).toBe("Submitted");

            const membersResponse =
                await request(app)
                    .get(
                        `/api/members/${applicationId}`
                    );

            expect(
                membersResponse.statusCode
            ).toBe(200);

            expect(
                membersResponse.body.success
            ).toBe(true);

            expect(
                membersResponse.body.data.length
            ).toBe(2);

        }
    );

});