function validateMember(data, file) {
    if (!data.fullName) {
        return "Full name is required";
    }

    if (!data.nationality) {
        return "Nationality is required";
    }

    const earnings = Number(data.earnings);

    if (
        isNaN(earnings) ||
        earnings < 0
    ) {
        return "Invalid earnings amount";
    }

    if (!file) {
        return "Passport upload is required";
    }

    if (
        data.reEnteringUk === "Yes" &&
        !data.travelNotes?.trim()
    ) {
        return "Additional travel dates are required";
    }

    return null;
}

module.exports = {
    validateMember
};
