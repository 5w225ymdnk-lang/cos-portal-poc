# CoS Portal Roadmap

## Vision

Create an internal CoS management platform that:

- Collects all information required for Creative Worker visa applications
- Allows applicants to self-submit information securely
- Automatically validates submissions
- Uses AI to verify passport data
- Reduces manual data entry into the Home Office portal
- Provides a complete audit trail
- Supports operational processing from application creation through CoS issuance

---

# Sprint 1 ✅ Foundation

## Admin

- Admin dashboard
- Application creation
- Application search
- Application deletion

## Applications

- Application records
- Application IDs
- Application tracking

## Members

- Member CRUD
- Progress calculation

---

# Sprint 2 ✅ Applicant Access

## Security

- Applicant access tokens
- Private application links
- Admin authentication

## Applicant Experience

- Applicant dashboard
- Member submission workflow
- Progress tracking
- Auto-submit

---

# Sprint 3 ✅ Workflow Tracking

## Statuses

- Draft
- In Progress
- Submitted

## Tracking

- createdAt timestamps
- updatedAt timestamps

## Dashboard

- Member counts
- Progress percentages

---

# Sprint 4 - Validation & Data Quality

## Application Validation

- Required fields
- Email validation
- Member count validation
- Venue validation

## Member Validation

- Date validation
- Earnings validation
- Show count validation
- Travel validation

## Upload Validation

- PDF only
- JPG only
- PNG only
- File size limits
- Malware-safe restrictions

## Error Handling

- Consistent API responses
- Human-readable error messages

---

# Sprint 5 - AI Passport Processing

## Passport OCR

Extract automatically:

- Passport number
- Full name
- Surname
- Given names
- Date of birth
- Nationality
- Gender
- Passport issue date
- Passport expiry date
- Issuing authority
- Issuing country

## AI Verification

Compare extraction against applicant submission.

Flag:

- Name mismatch
- Nationality mismatch
- Date mismatch
- Passport mismatch

## Verification Statuses

- Pending
- Verified
- Review Required
- Rejected

## Dashboard Indicators

- Passport verified badge
- Manual review queue

---

# Sprint 6 - Expanded Applicant Data

Additional fields required for Home Office processing.

## Personal Data

- Date of birth
- Gender
- Country of residence
- Country of citizenship

## Passport Data

- Issue date
- Expiry date
- Issuing authority
- Issuing country

## Visa Data

- Previous UK visas
- Current immigration status
- Visa refusals
- Immigration history

## Contact Data

- Email
- Telephone number

---

# Sprint 7 - Review Workflow

## Status Flow

Draft
→ In Progress
→ Submitted
→ Under Review
→ Approved
→ Rejected

## Admin Actions

- Review
- Approve
- Reject
- Request Amendments

## Notes

- Internal notes
- Review comments
- Decision history

---

# Sprint 8 - Document Centre

## Uploaded Documents

- Passport
- Supporting evidence
- Additional documents

## Admin Features

- View documents
- Download documents
- Document audit history

---

# Sprint 9 - Home Office Preparation

## Submission View

Generate a complete record showing:

### Sponsor Information

- Band
- Venues
- Contacts

### Applicant Information

- All personal data

### Employment Information

- Role
- Earnings
- Show counts

### Travel Information

- Entry dates
- Exit dates
- Re-entry requirements

### Passport Information

- OCR output
- Uploaded passport

## Submission Checklist

- Missing fields
- Missing passport
- Validation errors
- Review status

---

# Sprint 10 - Exports

## PDF Export

Complete applicant pack.

## Excel Export

Batch processing workbook.

## CSV Export

Reporting exports.

---

# Sprint 11 - Dashboard Enhancements

## Search

- Name
- Band
- Email
- Application ID

## Filtering

- Status
- Date
- Band

## Sorting

- Created date
- Updated date
- Status

## Metrics

- Open applications
- Submitted applications
- Approved applications
- Rejected applications

---

# Sprint 12 - Security

## Credentials

- Environment variables
- Secure secrets

## Access Control

- Session hardening
- Token protection

## Upload Security

- File validation
- Mime validation
- Virus scanning

---

# Sprint 13 - API Hardening

## Reliability

- Rate limiting
- Structured logging
- Request tracing

## Error Handling

- Centralised errors
- Better diagnostics

---

# Sprint 14 - Testing

## Unit Tests

- Validators
- Status transitions
- Passport processing

## Integration Tests

- API endpoints
- Authentication
- Application workflow

## End-to-End Tests

Application Creation
→ Applicant Completion
→ Passport Verification
→ Review
→ Approval

---

# Sprint 15 - Production Readiness

## Infrastructure

- HTTPS
- Reverse proxy
- Backups

## Monitoring

- Application logs
- Error reporting

## Deployment

- Automated deployment
- Environment configuration

---

# Future Enhancements

## AI Assistant

Allow admins to ask:

- "Which applications are missing passports?"
- "Which applications have travel issues?"
- "Show applications ready for submission."

## Home Office Integration

If APIs become available:

- Direct submission support
- Status synchronisation

## Venue Management

- Venue database
- Venue history
- Repeat venue detection

## Sponsor Management

- Multiple sponsors
- Multiple organisations

## Reporting Suite

- Processing times
- Application volumes
- Approval rates

## Multi-User Support

- Case workers
- Managers
- Auditors
- Role-based permissions