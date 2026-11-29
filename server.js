const path = require("path");
const express = require("express");
const db = require("./db");
const multer = require("multer");
const session = require("express-session");
const crypto = require("crypto");
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin";

const app = express();

app.use(
    session({
        secret: "change-this-secret",
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 24 * 60 * 60 * 1000
        }
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(
    "/uploads",
    express.static("uploads")
);
app.get("/", (req, res) => {
    res.redirect("/dashboard.html");
});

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
            placeOfBirth TEXT,
            countryOfBirth TEXT,
            homeAddress TEXT,

            firstEntryDate TEXT,
            finalExitDate TEXT,

            showCount INTEGER,
            earnings REAL,
            jobTitle TEXT,

            travellingFromIreland TEXT,
            reEnteringUk TEXT,

            travelNotes TEXT,

            passportNumber TEXT,
            passportExpiry TEXT,

            passportFile TEXT,

            createdAt TEXT,
            updatedAt TEXT
        )
    `);

});

/* ==========================
   FILE UPLOADS
========================== */

const storage = multer.diskStorage({
    destination: "./uploads",
    filename: (req, file, cb) => {
        cb(
            null,
            Date.now() + "-" + file.originalname
        );
    }
});

const upload = multer({
    storage,

    limits: {
        fileSize: 5 * 1024 * 1024
    },

    fileFilter: (req, file, cb) => {

        const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png"
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return cb(
                new Error(
                    "Only PDF, JPG and PNG passport files are allowed."
                )
            );
        }

        cb(null, true);
    }
});

/* ==========================
   APPLICATIONS
========================== */

app.post("/api/application", (req, res) => {

    const {
        bandName,
        contactName,
        contactEmail,
        memberCount,
        venueList
    } = req.body;

    if (
        !bandName ||
        !contactName ||
        !contactEmail ||
        !venueList
    ) {
        return res.status(400).json({
            error: "All fields are required"
        });
    }

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(contactEmail)) {
        return res.status(400).json({
            error: "Invalid email address"
        });
    }

    if (
        isNaN(memberCount) ||
        Number(memberCount) < 1 ||
        Number(memberCount) > 500
    ) {
        return res.status(400).json({
            error: "Invalid member count"
        });
    }

    const applicationId =
        "COS-" + Date.now();

    const accessToken =
        crypto.randomUUID();

    db.run(
        `
        INSERT INTO applications
        (
            applicationId,
            accessToken,
            bandName,
            contactName,
            contactEmail,
            memberCount,
            venueList,
            createdAt,
            status
        )
        VALUES
        (?,?,?,?,?,?,?,?,?)
        `,
        [
            applicationId,
            accessToken,
            bandName,
            contactName,
            contactEmail,
            memberCount,
            venueList,
            new Date().toISOString(),
            "Draft"
        ],
        err => {

            if (err) {
                return res
                    .status(500)
                    .json({ error: err.message });
            }

            res.json({
                applicationId,
                accessToken
            });

        }
    );

});

app.post("/api/application/draft", (req, res) => {

    const applicationId =
        "DRAFT-" + Date.now();

    const accessToken =
        crypto.randomUUID();

    db.run(
        `
        INSERT INTO applications
        (
            applicationId,
            accessToken,
            bandName,
            contactName,
            contactEmail,
            memberCount,
            venueList,
            createdAt,
            draft
        )
        VALUES (?,?,?,?,?,?,?,?,1)
        `,
        [
            applicationId,
            accessToken,
            req.body.bandName || "",
            req.body.contactName || "",
            req.body.contactEmail || "",
            req.body.memberCount || 0,
            req.body.venueList || "",
            new Date().toISOString()
        ],
        err => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                success: true,
                applicationId,
                accessToken
            });

        }
    );

});

app.get(
    "/api/application/:id",
    (req, res) => {

        db.get(
            `
            SELECT *
            FROM applications
            WHERE applicationId = ?
            `,
            [req.params.id],
            (err, row) => {

                if (err) {
                    return res
                        .status(500)
                        .json({
                            error: err.message
                        });
                }

                res.json(row);

            }
        );

    }
);

app.get(
    "/api/application/token/:token",
    (req, res) => {

        db.get(
            `
            SELECT *
            FROM applications
            WHERE accessToken = ?
            `,
            [req.params.token],
            (err, row) => {

                if (err) {
                    return res.status(500).json({
                        error: err.message
                    });
                }

                if (!row) {
                    return res.status(404).json({
                        error: "Application not found"
                    });
                }

                res.json(row);

            }
        );

    }
);

app.delete(
    "/api/application/:id",
    requireAdmin,
    (req, res) => {

        const applicationId =
            req.params.id;

        db.run(
            `
            DELETE FROM members
            WHERE applicationId = ?
            `,
            [applicationId],
            err => {

                if (err) {

                    return res.status(500).json({
                        error: err.message
                    });

                }

                db.run(
                    `
                    DELETE FROM applications
                    WHERE applicationId = ?
                    `,
                    [applicationId],
                    err => {

                        if (err) {

                            return res.status(500).json({
                                error: err.message
                            });

                        }

                        res.json({
                            success: true
                        });

                    }
                );

            }
        );

    }
);

/* ==========================
   MEMBERS
========================== */

app.post(
    "/api/member",
    upload.single("passport"),
    (req, res) => {

        if (!req.body.fullName) {
            return res.status(400).json({
                error: "Full name is required"
            });
        }

        if (!req.body.nationality) {
            return res.status(400).json({
                error: "Nationality is required"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                error: "Passport upload is required"
            });
        }

        if (
            req.body.reEnteringUk === "Yes" &&
            !req.body.travelNotes?.trim()
        ) {
            return res.status(400).json({
                error: "Additional travel dates are required"
            });
        }

        db.run(
            `
            INSERT INTO members
            (
                applicationId,

                fullName,
                nationality,

                dateOfBirth,
                gender,

                placeOfBirth,
                countryOfBirth,
                countryOfResidence,

                homeAddress,

                emailAddress,
                telephoneNumber,

                firstEntryDate,
                finalExitDate,

                travellingFromIreland,
                reEnteringUk,
                travelNotes,

                showCount,
                earnings,
                jobTitle,

                passportNumber,
                passportIssueDate,
                passportExpiry,
                issuingCountry,

                passportFile,

                createdAt,
                updatedAt
            )
            VALUES
            (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
            `,
            [
                req.body.applicationId,

                req.body.fullName,
                req.body.nationality,

                req.body.dateOfBirth,
                req.body.gender,

                req.body.placeOfBirth,
                req.body.countryOfBirth,
                req.body.countryOfResidence,

                req.body.homeAddress,

                req.body.emailAddress,
                req.body.telephoneNumber,

                req.body.firstEntryDate,
                req.body.finalExitDate,

                req.body.travellingFromIreland,
                req.body.reEnteringUk,
                req.body.travelNotes,

                req.body.showCount,
                req.body.earnings,
                req.body.jobTitle,

                req.body.passportNumber,
                req.body.passportIssueDate,
                req.body.passportExpiry,
                req.body.issuingCountry,

                req.file?.filename || null,

                new Date().toISOString(),
                new Date().toISOString()
            ],
            err => {

                if (err) {
                    return res
                        .status(500)
                        .json({
                            error: err.message
                        });
                }

                db.run(
                    `
                    UPDATE applications
                    SET status = 'In Progress'
                    WHERE applicationId = ?
                    AND status = 'Draft'
                    `,
                    [req.body.applicationId],
                    () => {

                        db.get(
                            `
                            SELECT memberCount
                            FROM applications
                            WHERE applicationId = ?
                            `,
                            [req.body.applicationId],
                            (err, application) => {

                                if (err || !application) {

                                    return res.json({
                                        success: true
                                    });

                                }

                                db.get(
                                    `
                                    SELECT COUNT(*) AS count
                                    FROM members
                                    WHERE applicationId = ?
                                    `,
                                    [req.body.applicationId],
                                    (err, result) => {

                                        if (
                                            !err &&
                                            result.count >= application.memberCount
                                        ) {

                                            db.run(
                                                `
                                                UPDATE applications
                                                SET status = 'Submitted'
                                                WHERE applicationId = ?
                                                `,
                                                [req.body.applicationId],
                                                () => {

                                                    res.json({
                                                        success: true
                                                    });

                                                }
                                            );

                                        } else {

                                            res.json({
                                                success: true
                                            });

                                        }

                                    }
                                );

                            }
                        );

                    }
                );

            }
        );

    }
);

app.get(
    "/api/members/:applicationId",
    (req, res) => {

        db.all(
            `
            SELECT *
            FROM members
            WHERE applicationId = ?
            ORDER BY id DESC
            `,
            [req.params.applicationId],
            (err, rows) => {

                if (err) {
                    return res
                        .status(500)
                        .json({
                            error: err.message
                        });
                }

                res.json(rows);

            }
        );

    }
);

app.get(
    "/api/member/:id",
    (req, res) => {

        db.get(
            `
            SELECT *
            FROM members
            WHERE id = ?
            `,
            [req.params.id],
            (err, row) => {

                if (err) {
                    return res
                        .status(500)
                        .json({
                            error: err.message
                        });
                }

                res.json(row);

            }
        );

    }
);

app.delete(
    "/api/member/:id",
    (req, res) => {

        db.run(
            `
            DELETE FROM members
            WHERE id = ?
            `,
            [req.params.id],
            err => {

                if (err) {
                    return res
                        .status(500)
                        .json({
                            error: err.message
                        });
                }

                res.json({
                    success: true
                });

            }
        );

    }
);

app.post("/api/login", (req, res) => {

    const {
        username,
        password
    } = req.body;

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {

        req.session.isAdmin = true;

        return res.json({
            success: true
        });

    }

    res.status(401).json({
        error: "Invalid credentials"
    });

});

app.get("/api/auth/me", (req, res) => {

    res.json({
        authenticated:
            !!req.session.isAdmin
    });

});

app.post("/api/logout", (req, res) => {

    req.session.destroy(() => {

        res.json({
            success: true
        });

    });

});


/* ==========================
   DASHBOARD
========================== */

function requireAdmin(
    req,
    res,
    next
) {

    if (!req.session.isAdmin) {

        return res.status(401).json({
            error: "Unauthorised"
        });

    }

    next();

}

app.get(
    "/api/dashboard",
    requireAdmin,
    (req, res) => {

        db.all(
            `SELECT * FROM applications`,
            [],
            (err, applications) => {

                if (err) {
                    return res
                        .status(500)
                        .json({
                            error: err.message
                        });
                }

                if (!applications.length) {
                    return res.json([]);
                }

                let results = [];
                let pending =
                    applications.length;

                applications.forEach(
                    application => {

                        db.all(
                            `
                            SELECT *
                            FROM members
                            WHERE applicationId = ?
                            `,
                            [
                                application.applicationId
                            ],
                            (err, members) => {

                                const progress =
                                    Math.min(
                                        100,
                                        Math.round(
                                            (
                                                members.length /
                                                application.memberCount
                                            ) * 100
                                        )
                                    );

                                results.push({
                                    ...application,
                                    progress,
                                    addedMembers:
                                        members.length
                                });

                                pending--;

                                if (
                                    pending === 0
                                ) {
                                    res.json(
                                        results
                                    );
                                }

                            }
                        );

                    }
                );

            }
        );

    }
);

app.post(
    "/api/recover",
    async (req, res) => {

        const email =
            req.body.email;

        db.all(
            `
            SELECT *
            FROM applications
            WHERE contactEmail = ?
            `,
            [email],
            async (err, rows) => {

                if (err) {

                    return res
                        .status(500)
                        .json({
                            error: err.message
                        });

                }

                if (!rows.length) {

                    return res.json({
                        success: true
                    });

                }

                const links =
                    rows.map(
                        app =>
                            `http://localhost:3000/application.html?token=${app.accessToken}`
                    ).join("\n");

            }
        );

    }
);

app.put(
    "/api/member/:id",
    upload.single("passport"),
    (req, res) => {

    db.run(
        `
        UPDATE members
        SET
            fullName = ?,
            nationality = ?,
            placeOfBirth = ?,
            countryOfBirth = ?,
            homeAddress = ?,

            firstEntryDate = ?,
            finalExitDate = ?,

            travellingFromIreland = ?,
            reEnteringUk = ?,
            travelNotes = ?,

            showCount = ?,
            earnings = ?,
            jobTitle = ?,
            updatedAt = ?

        WHERE id = ?
        `,
        [
            req.body.fullName,
            req.body.nationality,
            req.body.placeOfBirth,
            req.body.countryOfBirth,
            req.body.homeAddress,

            req.body.firstEntryDate,
            req.body.finalExitDate,

            req.body.travellingFromIreland,
            req.body.reEnteringUk,
            req.body.travelNotes,

            req.body.showCount,
            req.body.earnings,
            req.body.jobTitle,
            
            new Date().toISOString(),

            req.params.id
        ],
        function(err) {

            if (err) {

                return res.status(500).json({
                    error: err.message
                });

            }

            res.json({
                success: true
            });

        }
    );

});

app.put(
    "/api/application/:id/status",
    requireAdmin,
    (req, res) => {

        db.run(
            `
            UPDATE applications
            SET status = ?
            WHERE applicationId = ?
            `,
            [
                req.body.status,
                req.params.id
            ],
            err => {

                if (err) {

                    return res.status(500).json({
                        error: err.message
                    });

                }

                res.json({
                    success: true
                });

            }
        );

    }
);

/* ==========================
   START SERVER
========================== */

const PORT = 3000;

app.use((err, req, res, next) => {

    if (err instanceof multer.MulterError) {

        if (err.code === "LIMIT_FILE_SIZE") {

            return res.status(400).json({
                error: "Passport file must be smaller than 5MB."
            });
        }

        return res.status(400).json({
            error: err.message
        });
    }

    if (err) {

        return res.status(400).json({
            error: err.message
        });
    }

    next();
});

app.listen(PORT, () => {

    console.log(
        `Running on http://localhost:${PORT}`
    );

});