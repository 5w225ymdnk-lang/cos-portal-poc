# CoS Portal Roadmap

## Current Status

### Sprint 1 ✅ Foundation

#### Admin
- Admin dashboard
- Application creation
- Application search
- Application deletion

#### Applications
- Application records
- Application IDs
- Application tracking

#### Members
- Member CRUD
- Progress calculations

---

### Sprint 2 ✅ Applicant Access

#### Security
- Applicant access tokens
- Private application links
- Admin authentication

#### Applicant Experience
- Applicant dashboard
- Member submission workflow
- Progress tracking
- Auto-submit when application is complete

---

### Sprint 3 ✅ Workflow Tracking

#### Statuses
- Draft
- In Progress
- Submitted

#### Tracking
- createdAt timestamps
- updatedAt timestamps

#### Dashboard
- Member counts
- Progress percentages

---

### Sprint 4 ✅ Validation & Data Quality

#### Application Validation
- Required fields ✅
- Email validation ✅
- Member count validation ✅

#### Member Validation
- Travel validation ✅
- Earnings validation ✅

#### Upload Validation
- PDF uploads ✅
- JPG uploads ✅
- PNG uploads ✅
- MIME validation ✅
- File size limits ✅

#### Error Handling
- Human-readable error messages ✅
- Consistent API responses ✅

#### Frontend Compatibility
- Applicant dashboard updated for API contract ✅
- Application form updated for API contract ✅
- Member edit page updated for API contract ✅
- Dashboard updated for API contract ✅
- Authentication updated for API contract ✅

---

# Sprint 5 🚧 Quality & Testing (Current Sprint)

## API Testing
- Application creation tests ✅
- Draft creation tests ✅
- Member creation tests ✅
- Member validation tests ✅
- Authentication tests ✅
- Status update tests ✅

## Unit Testing

### Validation Helpers
- Application validation extracted from route handlers ✅
- Validation module created ✅
- Application validation unit tests ✅

### Remaining Unit Tests
- Member validation helpers ✅
- Progress calculations ⬜
- Status transition logic ⬜
- API response helpers ⬜

## Integration Testing
- Application creation workflow ⬜
- Applicant submission workflow ⬜
- Dashboard workflow ⬜
- Authentication workflow ⬜

## UI Testing
- Login flow ⬜
- Application creation ⬜
- Applicant dashboard ⬜
- Member editing ⬜
- Status management ⬜

## CI / Automation
- Test runner configured ✅
- Automated test execution ⬜
- Pull request validation ⬜

## Testing Infrastructure
- Jest configured ✅
- Supertest configured ✅
- Express app export for testing ✅
- Test database isolation ✅
- Test fixtures created ✅
- Database schema drift identified and resolved ✅
- Upload isolation ⬜

---

## Next Sprint 5 Task

### Progress Calculation Tests

Extract:

```js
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

---

## Sprint 6 ⬜ Applicant Recovery & Communication

### Recovery
- Application lookup by email
- Resume applications
- Recovery email links

### Communication
- Submission confirmation emails
- Reminder emails
- Application update emails

---

## Sprint 7 🟡 Review Workflow

### Status Flow
- Under Review ✅
- Approved ✅
- Closed ✅
- Rejected ⬜
- Amendments Required ⬜

### Review Features
- Internal notes ⬜
- Review comments ⬜
- Decision history ⬜

---

## Sprint 8 🟡 Document Centre

### Documents
- Passport uploads ✅
- Passport viewing ✅
- Passport replacement ⬜
- Supporting evidence ⬜
- Additional documents ⬜

### Admin
- Download documents ⬜
- Audit history ⬜

---

## Sprint 9 ⬜ AI Passport Processing

### OCR Extraction
- Passport number
- Name
- Nationality
- Date of birth
- Gender
- Issue date
- Expiry date
- Issuing country
- Issuing authority

### Verification
- Compare applicant data
- Flag mismatches
- Verification statuses

### Dashboard
- Verification badges
- Review queue

---

## Sprint 10 ⬜ Security Hardening

### Credentials
- Environment variables
- Secure secrets
- Remove hard-coded admin credentials

### Authentication
- Password hashing
- Session hardening

### Authorisation
- Role-based permissions

### Upload Security
- Virus scanning
- Secure document storage

---

## Future Enhancements

- PDF export
- Excel export
- CSV export
- Home Office preparation workflow
- Venue management
- Sponsor management
- Reporting
- Multi-user support
- AWS migration