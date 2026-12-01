const sqlite3 = require("sqlite3").verbose();

const DB_FILE =
    process.env.NODE_ENV === "test"
        ? "test.db"
        : "database.db";

console.log(`Using database: ${DB_FILE}`);

const db = new sqlite3.Database(DB_FILE);

db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            applicationId TEXT UNIQUE,
            accessToken TEXT UNIQUE,

            bandName TEXT,
            contactName TEXT,
            contactEmail TEXT,

            memberCount INTEGER,
            venueList TEXT,

            draft INTEGER DEFAULT 0,
            status TEXT DEFAULT 'Draft',

            createdAt TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS members (
            id INTEGER PRIMARY KEY AUTOINCREMENT,

            applicationId TEXT,

            fullName TEXT,
            nationality TEXT,

            dateOfBirth TEXT,
            gender TEXT,

            placeOfBirth TEXT,
            countryOfBirth TEXT,
            countryOfResidence TEXT,

            homeAddress TEXT,

            emailAddress TEXT,
            telephoneNumber TEXT,

            firstEntryDate TEXT,
            finalExitDate TEXT,

            travellingFromIreland TEXT,
            reEnteringUk TEXT,
            travelNotes TEXT,

            showCount INTEGER,
            earnings REAL,
            jobTitle TEXT,

            passportNumber TEXT,
            passportIssueDate TEXT,
            passportExpiry TEXT,
            issuingCountry TEXT,

            passportScannedAt TEXT,

            passportFile TEXT,

            passportVerified INTEGER DEFAULT 0,
            passportVerificationStatus TEXT DEFAULT 'Pending',

            passportScanStatus TEXT DEFAULT 'Not Scanned',
            passportScanError TEXT,

            createdAt TEXT,
            updatedAt TEXT
        )
    `);

    db.run(
    `ALTER TABLE members ADD COLUMN passportScannedAt TEXT`,
    () => {}
    );

    db.run(
        `ALTER TABLE members
        ADD COLUMN passportScanStatus TEXT
        DEFAULT 'Not Scanned'`,
        () => {}
    );

    db.run(
        `ALTER TABLE members
        ADD COLUMN passportScanError TEXT`,
        () => {}
    );

});

module.exports = db;