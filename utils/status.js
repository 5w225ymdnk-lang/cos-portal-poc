const VALID_TRANSITIONS = {
    Draft: [
        "In Progress"
    ],

    "In Progress": [
        "Submitted"
    ],

    Submitted: [
        "Under Review"
    ],

    "Under Review": [
        "Approved",
        "Rejected",
        "Closed"
    ],

    Approved: [
        "Closed"
    ],

    Rejected: [],

    Closed: []
};

function isValidStatusTransition(
    currentStatus,
    newStatus
) {
    const allowed =
        VALID_TRANSITIONS[currentStatus] || [];

    return allowed.includes(newStatus);
}

module.exports = {
    isValidStatusTransition,
    VALID_TRANSITIONS
};