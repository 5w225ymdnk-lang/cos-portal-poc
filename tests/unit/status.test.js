// tests/unit/status.test.js

const {
    isValidStatusTransition
} = require("../../utils/status");

describe(
    "Status transition validation",
    () => {

        test(
            "Draft -> In Progress",
            () => {
                expect(
                    isValidStatusTransition(
                        "Draft",
                        "In Progress"
                    )
                ).toBe(true);
            }
        );

        test(
            "Draft -> Submitted",
            () => {
                expect(
                    isValidStatusTransition(
                        "Draft",
                        "Submitted"
                    )
                ).toBe(false);
            }
        );

        test(
            "In Progress -> Submitted",
            () => {
                expect(
                    isValidStatusTransition(
                        "In Progress",
                        "Submitted"
                    )
                ).toBe(true);
            }
        );

        test(
            "Submitted -> Under Review",
            () => {
                expect(
                    isValidStatusTransition(
                        "Submitted",
                        "Under Review"
                    )
                ).toBe(true);
            }
        );

        test(
            "Under Review -> Approved",
            () => {
                expect(
                    isValidStatusTransition(
                        "Under Review",
                        "Approved"
                    )
                ).toBe(true);
            }
        );

        test(
            "Approved -> Closed",
            () => {
                expect(
                    isValidStatusTransition(
                        "Approved",
                        "Closed"
                    )
                ).toBe(true);
            }
        );

        test(
            "Closed cannot transition",
            () => {
                expect(
                    isValidStatusTransition(
                        "Closed",
                        "Draft"
                    )
                ).toBe(false);
            }
        );

    }
);