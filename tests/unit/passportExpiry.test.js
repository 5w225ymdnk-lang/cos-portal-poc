const {
    getPassportExpiryStatus
} = require("../../utils/passportExpiry");

describe(
    "passport expiry helper",
    () => {

        test(
            "returns Unknown when no date supplied",
            () => {

                const result =
                    getPassportExpiryStatus();

                expect(result.status)
                    .toBe("Unknown");

            }
        );

        test(
            "returns Expired for past dates",
            () => {

                const result =
                    getPassportExpiryStatus(
                        "2020-01-01"
                    );

                expect(result.status)
                    .toBe("Expired");

            }
        );

        test(
            "returns 6 month warning",
            () => {

                const future =
                    new Date();

                future.setDate(
                    future.getDate() + 90
                );

                const result =
                    getPassportExpiryStatus(
                        future
                            .toISOString()
                            .split("T")[0]
                    );

                expect(result.status)
                    .toBe(
                        "Expires Within 6 Months"
                    );

            }
        );

        test(
            "returns 12 month warning",
            () => {

                const future =
                    new Date();

                future.setDate(
                    future.getDate() + 250
                );

                const result =
                    getPassportExpiryStatus(
                        future
                            .toISOString()
                            .split("T")[0]
                    );

                expect(result.status)
                    .toBe(
                        "Expires Within 12 Months"
                    );

            }
        );

        test(
            "returns Valid",
            () => {

                const future =
                    new Date();

                future.setDate(
                    future.getDate() + 500
                );

                const result =
                    getPassportExpiryStatus(
                        future
                            .toISOString()
                            .split("T")[0]
                    );

                expect(result.status)
                    .toBe("Valid");

            }
        );

        test(
            "returns Invalid Date for malformed date",
            () => {

                const result =
                    getPassportExpiryStatus(
                        "banana"
                    );

                expect(result.status)
                    .toBe("Invalid Date");

            }
        );

        test(
            "returns Invalid Date for impossible date",
            () => {

                const result =
                    getPassportExpiryStatus(
                        "2026-99-99"
                    );

                expect(result.status)
                    .toBe("Invalid Date");

            }
        );

    }
);