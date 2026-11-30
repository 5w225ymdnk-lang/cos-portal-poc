const request = require("supertest");
const app = require("../../server");

describe("Application Creation Workflow", () => {

    test("user can create and retrieve an application", async () => {

        const createResponse = await request(app)
            .post("/api/application")
            .send({
                bandName: "Test Band",
                contactName: "John Smith",
                contactEmail: "john@test.com",
                memberCount: 3,
                venueList: "London, Manchester"
            });

        expect(createResponse.statusCode)
            .toBe(200);

        expect(createResponse.body.success)
            .toBe(true);

        expect(
            createResponse.body.data.applicationId
        ).toBeTruthy();

        expect(
            createResponse.body.data.accessToken
        ).toBeTruthy();

        const {
            applicationId,
            accessToken
        } = createResponse.body.data;

        const applicationResponse =
            await request(app)
                .get(
                    `/api/application/${applicationId}`
                );

        expect(applicationResponse.statusCode)
            .toBe(200);

        expect(
            applicationResponse.body.success
        ).toBe(true);

        expect(
            applicationResponse.body.data.applicationId
        ).toBe(applicationId);

        expect(
            applicationResponse.body.data.bandName
        ).toBe("Test Band");

        expect(
            applicationResponse.body.data.contactName
        ).toBe("John Smith");

        expect(
            applicationResponse.body.data.contactEmail
        ).toBe("john@test.com");

        expect(
            applicationResponse.body.data.memberCount
        ).toBe(3);

        expect(
            applicationResponse.body.data.status
        ).toBe("Draft");

        const tokenResponse =
            await request(app)
                .get(
                    `/api/application/token/${accessToken}`
                );

        expect(tokenResponse.statusCode)
            .toBe(200);

        expect(
            tokenResponse.body.success
        ).toBe(true);

        expect(
            tokenResponse.body.data.applicationId
        ).toBe(applicationId);

    });

});