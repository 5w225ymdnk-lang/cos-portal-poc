function calculateProgress(memberCount, completedMembers) {
    if (!memberCount || memberCount <= 0) {
        return 0;
    }

    return Math.min(
        100,
        Math.round((completedMembers / memberCount) * 100)
    );
}

module.exports = {
    calculateProgress
};