const {
    validateMember
} = require("../../utils/memberValidation");

describe("validateMember", () => {

    const validData = {
        fullName: "John Smith",
        nationality: "British",

        dateOfBirth: "1980-01-01",
        gender: "Male",

        passportNumber: "123456789",
        passportIssueDate: "2020-01-01",
        passportExpiry: "2030-01-01",
        issuingCountry: "United Kingdom",

        placeOfBirth: "London",
        countryOfBirth: "United Kingdom",

        homeAddress: "1 Test Street",

        firstEntryDate: "2027-01-01",
        finalExitDate: "2027-02-01",

        travellingFromIreland: "No",
        reEnteringUk: "No",
        travelNotes: "",

        showCount: 1,
        earnings: 1000,

        jobTitle: "Guitarist"
    };

    const validFile = {
        filename: "passport.pdf"
    };

    test("accepts valid member", () => {
        expect(
            validateMember(validData, validFile)
        ).toBeNull();
    });

    test("rejects missing full name", () => {
        expect(
            validateMember(
                {
                    ...validData,
                    fullName: ""
                },
                validFile
            )
        ).toBe("Full name is required");
    });

    test("rejects missing nationality", () => {
        expect(
            validateMember(
                {
                    ...validData,
                    nationality: ""
                },
                validFile
            )
        ).toBe("Nationality is required");
    });

    test("rejects negative earnings", () => {
        expect(
            validateMember(
                {
                    ...validData,
                    earnings: -1
                },
                validFile
            )
        ).toBe("Invalid earnings amount");
    });

    test("rejects non-numeric earnings", () => {
        expect(
            validateMember(
                {
                    ...validData,
                    earnings: "abc"
                },
                validFile
            )
        ).toBe("Invalid earnings amount");
    });

    test("rejects missing passport", () => {
        expect(
            validateMember(
                validData,
                null
            )
        ).toBe("Passport upload is required");
    });

    test("requires travel notes when re-entering UK", () => {
        expect(
            validateMember(
                {
                    ...validData,
                    reEnteringUk: "Yes",
                    travelNotes: ""
                },
                validFile
            )
        ).toBe(
            "Additional travel dates are required"
        );
    });
});