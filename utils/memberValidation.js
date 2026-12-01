function validateMember(data, file) {

    const requiredFields = {
        fullName: "Full name",
        nationality: "Nationality",
        dateOfBirth: "Date of birth",
        gender: "Gender",
        passportNumber: "Passport number",
        passportIssueDate: "Passport issue date",
        passportExpiry: "Passport expiry date",
        issuingCountry: "Issuing country",
        placeOfBirth: "Place of birth",
        countryOfBirth: "Country of birth",
        homeAddress: "Home address",
        firstEntryDate: "First entry date",
        finalExitDate: "Final exit date",
        travellingFromIreland: "Travelling from Ireland",
        reEnteringUk: "Re-entering UK",
        jobTitle: "Job title"
    };

    for (const [field, label] of Object.entries(requiredFields)) {
        if (!data[field]?.toString().trim()) {
            return `${label} is required`;
        }
    }

    const showCount = Number(data.showCount);

    if (
        isNaN(showCount) ||
        showCount < 1
    ) {
        return "Number of UK shows must be at least 1";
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
