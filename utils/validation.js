function validateApplication(data) {
    const {
        bandName,
        contactName,
        contactEmail,
        memberCount,
        venueList
    } = data;

    if (
        !bandName ||
        !contactName ||
        !contactEmail ||
        !venueList
    ) {
        return "All fields are required";
    }

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(contactEmail)) {
        return "Invalid email address";
    }

    if (
        isNaN(memberCount) ||
        Number(memberCount) < 1 ||
        Number(memberCount) > 500
    ) {
        return "Invalid member count";
    }

    return null;
}

module.exports = {
    validateApplication
};