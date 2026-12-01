function getPassportExpiryStatus(expiryDate) {

    if (!expiryDate) {
        return {
            status: "Unknown",
            colour: "grey",
            daysRemaining: null
        };
    }

    const expiry =
        new Date(expiryDate);

    if (isNaN(expiry.getTime())) {
        return {
            status: "Invalid Date",
            colour: "red",
            daysRemaining: null
        };
    }

    const today =
        new Date();

    today.setHours(
        0, 0, 0, 0
    );

    expiry.setHours(
        0, 0, 0, 0
    );

    const daysRemaining =
        Math.floor(
            (expiry - today) /
            (1000 * 60 * 60 * 24)
        );

    if (daysRemaining < 0) {
        return {
            status: "Expired",
            colour: "red",
            daysRemaining
        };
    }

    if (daysRemaining <= 180) {
        return {
            status: "Expires Within 6 Months",
            colour: "red",
            daysRemaining
        };
    }

    if (daysRemaining <= 365) {
        return {
            status: "Expires Within 12 Months",
            colour: "orange",
            daysRemaining
        };
    }

    return {
        status: "Valid",
        colour: "green",
        daysRemaining
    };

}

module.exports = {
    getPassportExpiryStatus
};