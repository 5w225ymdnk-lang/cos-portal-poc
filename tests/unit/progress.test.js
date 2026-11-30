const { calculateProgress } = require("../../utils/progress");

describe("calculateProgress", () => {
    test("returns 0 when no members exist", () => {
        expect(calculateProgress(5, 0)).toBe(0);
    });

    test("calculates percentage correctly", () => {
        expect(calculateProgress(10, 5)).toBe(50);
    });

    test("rounds percentages correctly", () => {
        expect(calculateProgress(3, 1)).toBe(33);
    });

    test("returns 100 when complete", () => {
        expect(calculateProgress(5, 5)).toBe(100);
    });

    test("caps progress at 100", () => {
        expect(calculateProgress(5, 7)).toBe(100);
    });

    test("returns 0 when member count is zero", () => {
        expect(calculateProgress(0, 5)).toBe(0);
    });

    test("returns 0 when member count is null", () => {
        expect(calculateProgress(null, 5)).toBe(0);
    });
});