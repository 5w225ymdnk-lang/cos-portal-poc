const {
    validateApplication
} = require("../../utils/validation");

describe("validateApplication", () => {

    test("returns null for valid application", () => {
        const result = validateApplication({
            bandName: "The Test Band",
            contactName: "John Smith",
            contactEmail: "john@test.com",
            memberCount: 5,
            venueList: "London"
        });

        expect(result).toBeNull();
    });

    test("rejects missing band name", () => {
        const result = validateApplication({
            bandName: "",
            contactName: "John Smith",
            contactEmail: "john@test.com",
            memberCount: 5,
            venueList: "London"
        });

        expect(result).toBe("All fields are required");
    });

    test("rejects missing contact email", () => {
        const result = validateApplication({
            bandName: "Band",
            contactName: "John Smith",
            contactEmail: "",
            memberCount: 5,
            venueList: "London"
        });

        expect(result).toBe("All fields are required");
    });

    test("rejects invalid email", () => {
        const result = validateApplication({
            bandName: "Band",
            contactName: "John Smith",
            contactEmail: "not-an-email",
            memberCount: 5,
            venueList: "London"
        });

        expect(result).toBe("Invalid email address");
    });

    test("rejects member count below 1", () => {
        const result = validateApplication({
            bandName: "Band",
            contactName: "John Smith",
            contactEmail: "john@test.com",
            memberCount: 0,
            venueList: "London"
        });

        expect(result).toBe("Invalid member count");
    });

    test("rejects member count above 500", () => {
        const result = validateApplication({
            bandName: "Band",
            contactName: "John Smith",
            contactEmail: "john@test.com",
            memberCount: 501,
            venueList: "London"
        });

        expect(result).toBe("Invalid member count");
    });

    test("rejects non-numeric member count", () => {
        const result = validateApplication({
            bandName: "Band",
            contactName: "John Smith",
            contactEmail: "john@test.com",
            memberCount: "abc",
            venueList: "London"
        });

        expect(result).toBe("Invalid member count");
    });

});