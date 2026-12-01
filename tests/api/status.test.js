const request = require("supertest");
const path = require("path");
const app = require("../../server");

function addValidMember(requestBuilder) {
    return requestBuilder
        .field("fullName", "Member One")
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

        const memberResponse = await addValidMember(
            request(app)
                .post("/api/member")
                .field("applicationId", applicationId)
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

        application = await request(app)
            .get(`/api/application/${applicationId}`);

        expect(application.body.data.status)
            .toBe("In Progress");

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

        const memberResponse = await addValidMember(
            request(app)
                .post("/api/member")
                .field("applicationId", applicationId)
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

        const application = await request(app)
            .get(`/api/application/${applicationId}`);

        expect(application.body.data.status)
            .toBe("Submitted");

    });

    test("admin can perform valid status transition", async () => {

        const agent = request.agent(app);

        await agent
            .post("/api/login")
            .send({
                username: "admin",
                password: "admin"
            });

        const applicationResponse = await agent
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

        const updateResponse = await agent
            .put(`/api/application/${applicationId}/status`)
            .send({
                status: "In Progress"
            });

        expect(updateResponse.statusCode)
            .toBe(200);

        expect(updateResponse.body.success)
            .toBe(true);

    });

    test("invalid status transition is rejected", async () => {

        const agent = request.agent(app);

        await agent
            .post("/api/login")
            .send({
                username: "admin",
                password: "admin"
            });

        const applicationResponse = await agent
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

        const updateResponse = await agent
            .put(`/api/application/${applicationId}/status`)
            .send({
                status: "Closed"
            });

        expect(updateResponse.statusCode)
            .toBe(400);

        expect(updateResponse.body.success)
            .toBe(false);

        expect(updateResponse.body.error)
            .toBe("Invalid status transition");

    });

});