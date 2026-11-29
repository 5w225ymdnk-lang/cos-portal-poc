const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("database.db");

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

    db.run(
        `
        ALTER TABLE applications
        ADD COLUMN accessToken TEXT
        `,
        err => {}
    );

    db.run(
        `
        ALTER TABLE applications
        ADD COLUMN draft INTEGER DEFAULT 0
        `,
        err => {}
    );

    db.run(
        `
        ALTER TABLE applications
        ADD COLUMN status TEXT DEFAULT 'Draft'
        `,
        err => {}
    );

    db.run(`
        CREATE TABLE IF NOT EXISTS members (
            id INTEGER PRIMARY KEY AUTOINCREMENT,

            applicationId TEXT,

            fullName TEXT,
            nationality TEXT,
            placeOfBirth TEXT,
            countryOfBirth TEXT,
            homeAddress TEXT,

            firstEntryDate TEXT,
            finalExitDate TEXT,

            travellingFromIreland TEXT,
            reEnteringUk TEXT,
            travelNotes TEXT,

            showCount INTEGER,
            earnings TEXT,
            jobTitle TEXT,

            passportNumber TEXT,
            passportExpiry TEXT,
            passportFile TEXT
        )
    `);

    db.run(
        `
        ALTER TABLE members
        ADD COLUMN travelNotes TEXT
        `,
        err => {}
    );

});

module.exports = db;