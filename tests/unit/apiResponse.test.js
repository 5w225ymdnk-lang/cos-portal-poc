const {
    success,
    failure
} = require("../../utils/apiResponse");

describe("API Response Helpers", () => {

    test("success returns standard success response", () => {

        expect(
            success({
                id: 123
            })
        ).toEqual({
            success: true,
            data: {
                id: 123
            }
        });

    });

    test("success returns empty object when no data supplied", () => {

        expect(
            success()
        ).toEqual({
            success: true,
            data: {}
        });

    });

    test("failure returns standard error response", () => {

        expect(
            failure("Something went wrong")
        ).toEqual({
            success: false,
            error: "Something went wrong"
        });

    });

});