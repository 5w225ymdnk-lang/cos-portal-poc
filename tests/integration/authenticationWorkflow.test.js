const request = require("supertest");
const app = require("../../server");

describe("Authentication Workflow", () => {

    test(
        "admin can log in, access protected routes, log out and lose access",
        async () => {

            const agent = request.agent(app);

            const unauthenticatedResponse =
                await agent.get("/api/dashboard");

            expect(
                unauthenticatedResponse.statusCode
            ).toBe(401);

            const loginResponse =
                await agent
                    .post("/api/login")
                    .send({
                        username: "admin",
                        password: "admin"
                    });

            expect(loginResponse.statusCode)
                .toBe(200);

            expect(
                loginResponse.body.success
            ).toBe(true);

            const authResponse =
                await agent.get("/api/auth/me");

            expect(authResponse.statusCode)
                .toBe(200);

            expect(
                authResponse.body.data.authenticated
            ).toBe(true);

            const dashboardResponse =
                await agent.get("/api/dashboard");

            expect(
                dashboardResponse.statusCode
            ).toBe(200);

            const logoutResponse =
                await agent
                    .post("/api/logout");

            expect(
                logoutResponse.statusCode
            ).toBe(200);

            expect(
                logoutResponse.body.success
            ).toBe(true);

            const loggedOutAuthResponse =
                await agent.get("/api/auth/me");

            expect(
                loggedOutAuthResponse.statusCode
            ).toBe(200);

            expect(
                loggedOutAuthResponse.body.data.authenticated
            ).toBe(false);

            const deniedResponse =
                await agent.get("/api/dashboard");

            expect(
                deniedResponse.statusCode
            ).toBe(401);

        }
    );

    test(
        "invalid credentials are rejected",
        async () => {

            const response =
                await request(app)
                    .post("/api/login")
                    .send({
                        username: "admin",
                        password: "wrong-password"
                    });

            expect(response.statusCode)
                .toBe(401);

            expect(response.body.error)
                .toBe("Invalid credentials");

        }
    );

});