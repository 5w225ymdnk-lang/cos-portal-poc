const path = require("path");
const express = require("express");
const db = require("./db");
const multer = require("multer");
const session = require("express-session");
const crypto = require("crypto");
require("dotenv").config();
const ADMIN_USERNAME =
    process.env.ADMIN_USERNAME ||
    (
        process.env.NODE_ENV === "test"
            ? "admin"
            : undefined
    );

const ADMIN_PASSWORD_HASH =
    process.env.ADMIN_PASSWORD_HASH ||
    (
        process.env.NODE_ENV === "test"
            ? "$2b$12$HpOO/2E5rQ.5Lxbam4FQseXDE9R/KAamJ3QhKyJVPnoOCf3wtPznW"
            : undefined
    );
const passportRoutes = require("./routes/passport");
const fs = require("fs");
const { analysePassport } = require("./utils/passport-ai");

const {
    validateApplication
} = require("./utils/validation");

const {
    validateMember
} = require("./utils/memberValidation");

const {
    isValidStatusTransition
} = require("./utils/status");

const {
    getPassportExpiryStatus
} = require(
    "./utils/passportExpiry"
);

const bcrypt = require("bcrypt");

const {
    success,
    failure
} = require("./utils/apiResponse");

const app = express();

app.use("/api/passport", passportRoutes);

const SESSION_SECRET =
    process.env.NODE_ENV === "test"
        ? (
            process.env.SESSION_SECRET ||
            "test-session-secret"
        )
        : process.env.SESSION_SECRET;

if (
    process.env.NODE_ENV !== "test" &&
    !SESSION_SECRET
) {
    throw new Error(
        "SESSION_SECRET environment variable is required"
    );
}

app.use(
    session({
        secret: SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 24 * 60 * 60 * 1000,
            httpOnly: true,
            secure:
                process.env.NODE_ENV ===
                "production",
            sameSite: "strict"
        }
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(
    "/uploads",
    express.static(
        process.env.NODE_ENV === "test"
            ? "test-uploads"
            : "uploads"
    )
);
app.get("/", (req, res) => {
    res.redirect("/dashboard.html");
});

/* ==========================
   FILE UPLOADS
========================== */

const uploadDirectory =
    process.env.NODE_ENV === "test"
        ? "./test-uploads"
        : "./uploads";

const storage = multer.diskStorage({
    destination: uploadDirectory,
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

    const validationError =
        validateApplication(req.body);

    if (validationError) {
        return res
            .status(400)
            .json(failure(validationError));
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

            res.json(
                success({
                    applicationId,
                    accessToken
                })
            );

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
                return res.status(500).json(
                    failure(err.message)
                );
            }

            res.json(
                success({
                    applicationId,
                    accessToken
                })
            );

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

                res.json(
                    success(row)
                );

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
                    return res.status(500).json(
                        failure(err.message)
                    );
                }

                if (!row) {
                    return res.status(404).json(
                        failure("Application not found")
                    );
                }

                res.json(
                    success(row)
                );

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

                    return res.status(500).json(
                        failure(err.message)
                    );

                }

                db.run(
                    `
                    DELETE FROM applications
                    WHERE applicationId = ?
                    `,
                    [applicationId],
                    err => {

                        if (err) {

                            return res.status(500).json(
                                failure(err.message)
                            );

                        }

                        res.json(
                            success()
                        );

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

        const validationError =
            validateMember(
                req.body,
                req.file
            );

        if (validationError) {
            return res
                .status(400)
                .json(
                    failure(validationError)
                );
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

                passportScannedAt,
                passportScanStatus,
                passportScanError,

                passportFile,

                createdAt,
                updatedAt
            )
            VALUES
            (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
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

                req.body.passportScannedAt || null,
                req.body.passportScanStatus || null,
                req.body.passportScanError || null,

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

                                    return res.json(
                                        success()
                                    );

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

                                                    res.json(
                                                        success()
                                                    );

                                                }
                                            );

                                        } else {

                                            res.json(
                                                success()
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

                res.json(
                    success(rows)
                );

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

                const passportExpiry =
                    getPassportExpiryStatus(
                        row.passportExpiry
                    );

                res.json(
                    success({
                        ...row,
                        passportExpiryStatus:
                            passportExpiry
                    })
                );

            }
        );

    }
);

app.delete(
    "/api/member/:id",
    requireAdmin,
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

                res.json(
                    success()
                );

            }
        );

    }
);

app.post(
    "/api/login",
    async (req, res) => {

        const {
            username,
            password
        } = req.body;

        console.log(
            "ADMIN_USERNAME =",
            ADMIN_USERNAME
        );

        console.log(
            "HASH EXISTS =",
            !!ADMIN_PASSWORD_HASH
        );

        if (
            username !== ADMIN_USERNAME
        ) {
            return res
                .status(401)
                .json(
                    failure(
                        "Invalid credentials"
                    )
                );
        }

        const valid =
            await bcrypt.compare(
                password,
                ADMIN_PASSWORD_HASH
            );

        console.log(
            "PASSWORD VALID =",
            valid
        );

        if (!valid) {
            return res
                .status(401)
                .json(
                    failure(
                        "Invalid credentials"
                    )
                );
        }

        req.session.isAdmin = true;

        res.json(
            success()
        );

    }
);

app.get("/api/auth/me", (req, res) => {

    res.json(
        success({
            authenticated:
                !!req.session.isAdmin
        })
    );

});

app.post("/api/logout", (req, res) => {

    req.session.destroy(() => {

        res.json(
            success()
        );

    });

});

app.post(
    "/api/member/:id/scan-passport",
    async (req, res) => {

        try {

            db.get(
                `
                SELECT *
                FROM members
                WHERE id = ?
                `,
                [req.params.id],
                async (err, member) => {

                    if (err) {
                        return res.status(500).json(
                            failure(err.message)
                        );
                    }

                    if (!member) {
                        return res.status(404).json(
                            failure("Member not found")
                        );
                    }

                    if (!member.passportFile) {
                        return res.status(400).json(
                            failure(
                                "No passport has been uploaded for this member"
                            )
                        );
                    }

                    const uploadDirectory =
                        process.env.NODE_ENV === "test"
                            ? "test-uploads"
                            : "uploads";

                    const passportPath =
                        path.join(
                            __dirname,
                            uploadDirectory,
                            member.passportFile
                        );

                    if (!fs.existsSync(passportPath)) {
                        return res.status(404).json(
                            failure(
                                "Passport file does not exist"
                            )
                        );
                    }

                    const imageBuffer =
                        fs.readFileSync(passportPath);

                    const result =
                        await analysePassport(
                            imageBuffer
                        );

                    const cleaned =
                        result
                            .replace("```json", "")
                            .replace("```", "")
                            .trim();

                    const passportData =
                        JSON.parse(cleaned);

                    db.run(
                        `
                        UPDATE members
                        SET
                            passportNumber = ?,
                            nationality = ?,
                            dateOfBirth = ?,
                            gender = ?,
                            passportIssueDate = ?,
                            passportExpiry = ?,
                            issuingCountry = ?,
                            passportScannedAt = ?,
                            passportScanStatus = ?,
                            passportScanError = ?,
                            updatedAt = ?
                        WHERE id = ?
                        `,
                        [
                            passportData.passportNumber || null,
                            passportData.nationality || null,
                            passportData.dateOfBirth || null,
                            passportData.gender || null,
                            passportData.issueDate || null,
                            passportData.expiryDate || null,
                            passportData.issuingCountry || null,

                            new Date().toISOString(),
                            "Success",
                            null,
                            new Date().toISOString(),

                            member.id
                        ],
                        err => {

                            if (err) {
                                return res.status(500).json(
                                    failure(err.message)
                                );
                            }

                            db.get(
                                `
                                SELECT *
                                FROM members
                                WHERE id = ?
                                `,
                                [member.id],
                                (err, updatedMember) => {

                                    if (err) {
                                        return res.status(500).json(
                                            failure(err.message)
                                        );
                                    }

                                    res.json(
                                        success(updatedMember)
                                    );

                                }
                            );

                        }
                    );

                }
            );

        } catch (error) {

            console.error(error);

            db.run(
                `
                UPDATE members
                SET
                    passportScanStatus = ?,
                    passportScanError = ?,
                    updatedAt = ?
                WHERE id = ?
                `,
                [
                    "Failed",
                    error.message,
                    new Date().toISOString(),
                    req.params.id
                ]
            );

            res.status(500).json(
                failure("Passport scan failed")
            );

        }

    }
);

app.put(
    "/api/member/:id/passport-status",
    requireAdmin,
    (req, res) => {

        const {
            passportVerificationStatus
        } = req.body;

        const validStatuses = [
            "Pending",
            "Accepted",
            "Requires Review"
        ];

        if (
            !validStatuses.includes(
                passportVerificationStatus
            )
        ) {
            return res.status(400).json(
                failure(
                    "Invalid passport verification status"
                )
            );
        }

        db.run(
            `
            UPDATE members
            SET
                passportVerificationStatus = ?,
                updatedAt = ?
            WHERE id = ?
            `,
            [
                passportVerificationStatus,
                new Date().toISOString(),
                req.params.id
            ],
            err => {

                if (err) {
                    return res.status(500).json(
                        failure(err.message)
                    );
                }

                res.json(
                    success()
                );

            }
        );

    }
);


/* ==========================
   DASHBOARD
========================== */

function requireAdmin(
    req,
    res,
    next
) {

    if (!req.session.isAdmin) {

        return res.status(401).json(
            failure("Unauthorised")
        );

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

                                let validPassports = 0;
                                let warningPassports = 0;
                                let criticalPassports = 0;
                                let expiredPassports = 0;

                                let acceptedPassports = 0;
                                let pendingPassports = 0;
                                let reviewRequiredPassports = 0;

                                members.forEach(member => {

                                    const expiry =
                                        getPassportExpiryStatus(
                                            member.passportExpiry
                                        );

                                    if (
                                        expiry.status === "Valid"
                                    ) {
                                        validPassports++;
                                    }

                                    if (
                                        expiry.status ===
                                        "Expires Within 12 Months"
                                    ) {
                                        warningPassports++;
                                    }

                                    if (
                                        expiry.status ===
                                        "Expires Within 6 Months"
                                    ) {
                                        criticalPassports++;
                                    }

                                    if (
                                        expiry.status === "Expired"
                                    ) {
                                        expiredPassports++;
                                    }

                                    if (
                                        member.passportVerificationStatus ===
                                        "Accepted"
                                    ) {
                                        acceptedPassports++;
                                    }

                                    if (
                                        member.passportVerificationStatus ===
                                        "Requires Review"
                                    ) {
                                        reviewRequiredPassports++;
                                    }

                                    if (
                                        !member.passportVerificationStatus ||
                                        member.passportVerificationStatus ===
                                        "Pending"
                                    ) {
                                        pendingPassports++;
                                    }

                                });

                                results.push({
                                    ...application,
                                    progress,
                                    addedMembers:
                                        members.length,

                                    passportSummary: {
                                    validPassports,
                                    warningPassports,
                                    criticalPassports,
                                    expiredPassports
                                },

                                passportReviewSummary: {
                                    acceptedPassports,
                                    pendingPassports,
                                    reviewRequiredPassports
                                }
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

            dateOfBirth = ?,
            gender = ?,

            placeOfBirth = ?,
            countryOfBirth = ?,

            passportNumber = ?,
            passportIssueDate = ?,
            passportExpiry = ?,
            issuingCountry = ?,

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

            req.body.dateOfBirth,
            req.body.gender,

            req.body.placeOfBirth,
            req.body.countryOfBirth,

            req.body.passportNumber,
            req.body.passportIssueDate,
            req.body.passportExpiry,
            req.body.issuingCountry,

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

                return res.status(500).json(
                    failure(err.message)
                );

            }

            res.json(
                success()
            );

        }
    );

});

app.put(
    "/api/application/:id/status",
    requireAdmin,
    (req, res) => {

        db.get(
            `
            SELECT status
            FROM applications
            WHERE applicationId = ?
            `,
            [req.params.id],
            (err, application) => {

                if (err) {
                    return res
                        .status(500)
                        .json(
                            failure(err.message)
                        );
                }

                if (!application) {
                    return res
                        .status(404)
                        .json(
                            failure(
                                "Application not found"
                            )
                        );
                }

                if (
                    !isValidStatusTransition(
                        application.status,
                        req.body.status
                    )
                ) {
                    return res
                        .status(400)
                        .json(
                            failure(
                                "Invalid status transition"
                            )
                        );
                }

                if (req.body.status === "Approved") {

                    return db.all(
                        `
                        SELECT passportExpiry
                        FROM members
                        WHERE applicationId = ?
                        `,
                        [req.params.id],
                        (err, members) => {

                            if (err) {
                                return res.status(500).json(
                                    failure(err.message)
                                );
                            }

                            const hasExpiredPassport =
                                members.some(member => {

                                    const expiry =
                                        getPassportExpiryStatus(
                                            member.passportExpiry
                                        );

                                    return (
                                        expiry.status ===
                                        "Expired"
                                    );

                                });

                            if (hasExpiredPassport) {

                                return res.status(400).json(
                                    failure(
                                        "Application contains expired passports and cannot be approved."
                                    )
                                );

                            }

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
                                        return res.status(500).json(
                                            failure(err.message)
                                        );
                                    }

                                    res.json(
                                        success()
                                    );

                                }
                            );

                        }
                    );

                }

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
                            return res
                                .status(500)
                                .json(
                                    failure(
                                        err.message
                                    )
                                );
                        }

                        res.json(
                            success()
                        );

                    }
                );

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

            return res.status(400).json(
                failure("Passport file must be smaller than 5MB.")
            );
        }

        return res.status(400).json(
            failure(err.message)
        );
    }

    if (err) {

        return res.status(400).json(
            failure(err.message)
        );
    }

    next();
});

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;