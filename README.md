# CoS Portal POC

A lightweight web application for managing UK Creative Worker Certificate of Sponsorship (CoS) applications.

The portal enables promoters, tour managers, agents and applicants to collect all information required for Creative Worker visa sponsorship, track application progress, upload supporting documents and manage submissions through a secure applicant portal.

---

# Features

## Applicant Portal

Applicants receive a unique secure access token that allows them to:

- Access only their own application
- View application progress
- Add members to an application
- Edit submitted member information
- Upload passport copies
- Track completion status

### Information Captured

- Full name
- Nationality
- Place of birth
- Country of birth
- Home address
- First UK entry date
- Final UK exit date
- Ireland arrival declaration
- UK re-entry declaration
- Additional travel notes
- Number of UK performances
- Earnings for UK engagements
- Job title / role
- Passport document upload

---

## Admin Portal

Administrators can:

- View all applications
- Search applications
- Review progress
- Delete applications
- Delete associated members
- Access applicant dashboards
- View uploaded passport files
- Manage submitted member records

---

# Technology Stack

## Backend

- Node.js
- Express.js
- SQLite
- Express Session
- Multer

## Frontend

- HTML
- CSS
- Vanilla JavaScript

## Storage

Current:

- SQLite database
- Local file storage (`/uploads`)

Planned:

- Amazon S3
- DynamoDB
- Terraform-managed infrastructure

---

# Application Workflow

```text
Admin
 │
 ├── Creates Application
 │
 └── Applicant Receives Magic Link
         │
         ▼
 Applicant Dashboard
         │
         ├── Add Member
         ├── Edit Member
         ├── Upload Passport
         └── Track Progress
         │
         ▼
 Application Complete
```

---

# Security Model

## Applicant Access

Each application receives a unique access token:

```text
/applicant.html?token=<token>
```

Applicants can only access their own application using this token.

## Administrator Access

Administrative functionality is protected behind authentication:

```text
/login.html
```

Current implementation:

- Session-based authentication
- Protected dashboard
- Protected application deletion

Future improvements:

- Environment variables
- Password hashing (bcrypt)
- Role-based access
- Audit logging

---

# Running Locally

## Prerequisites

- Node.js
- npm

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd cos-portal-poc
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
node server.js
```

Application will be available at:

```text
http://localhost:3000
```

---

# Database

## applications

Stores high-level application information.

### Fields

```text
applicationId
accessToken
bandName
contactName
contactEmail
memberCount
venueList
draft
createdAt
```

## members

Stores individual applicant information.

### Fields

```text
applicationId

fullName
nationality
placeOfBirth
countryOfBirth
homeAddress

firstEntryDate
finalExitDate

travellingFromIreland
reEnteringUk
travelNotes

showCount
earnings
jobTitle

passportFile
```

---

# Current Project Status

## Sprint 1 ✅

- Application creation
- Progress tracking
- Member creation
- SQLite integration

## Sprint 2 ✅

- Applicant dashboard
- Token access
- Applicant editing
- Validation
- Travel workflow

## Sprint 3 ✅

- Admin authentication
- Admin dashboard
- Search
- Delete applications
- Draft support

## Sprint 4 🚧

### Completed

- Member editing
- Travel note editing
- Earnings editing
- Passport viewing

### In Progress

- Passport replacement
- Application statuses
- Audit timestamps
- Dashboard filtering

---

# Planned Infrastructure Migration

Future releases will move away from local file storage and SQLite:

## Storage

- Amazon S3
- Secure document storage
- Private file access

## Database

- DynamoDB
- Point-in-time recovery
- Automated backups

## Infrastructure

- Terraform
- Environment separation
- IAM security controls
- CI/CD deployment

---

# Disclaimer

This project is currently a proof-of-concept (POC) and is not intended for production use without additional security hardening, infrastructure improvements and compliance review.

Planned production work includes:

- Password hashing
- Secrets management
- Audit logging
- Rate limiting
- Secure file storage
- Data retention controls
- GDPR compliance workflows