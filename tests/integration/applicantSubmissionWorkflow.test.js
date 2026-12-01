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

            const memberOneResponse =
                await addValidMember(
                    request(app)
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

            expect(memberOneResponse.statusCode)
                .toBe(200);

            application =
                await request(app)
                    .get(
                        `/api/application/${applicationId}`
                    );

            expect(
                application.body.data.status
            ).toBe("In Progress");

            const memberTwoResponse =
                await addValidMember(
                    request(app)
                        .post("/api/member")
                        .field(
                            "applicationId",
                            applicationId
                        ),
                    "Member Two"
                )
                    .attach(
                        "passport",
                        path.resolve(
                            __dirname,
                            "../fixtures/test-passport.png"
                        )
                    );

            expect(memberTwoResponse.statusCode)
                .toBe(200);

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