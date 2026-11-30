# CoS Portal Roadmap

## Current Status

### Sprint 1 ✅ Foundation

#### Admin
- Admin dashboard ✅
- Application creation ✅
- Application search ✅
- Application deletion ✅

#### Applications
- Application records ✅
- Application IDs ✅
- Application tracking ✅

#### Members
- Member CRUD ✅
- Progress calculations ✅

---

### Sprint 2 ✅ Applicant Access

#### Security
- Applicant access tokens ✅
- Private application links ✅
- Admin authentication ✅

#### Applicant Experience
- Applicant dashboard ✅
- Member submission workflow ✅
- Progress tracking ✅
- Auto-submit when application is complete ✅

---

### Sprint 3 ✅ Workflow Tracking

#### Statuses
- Draft ✅
- In Progress ✅
- Submitted ✅

#### Tracking
- createdAt timestamps ✅
- updatedAt timestamps ✅

#### Dashboard
- Member counts ✅
- Progress percentages ✅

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
- Applicant dashboard updated ✅
- Application form updated ✅
- Member edit page updated ✅
- Dashboard updated ✅
- Authentication updated ✅

---

# Sprint 5 ✅ Quality & Testing

## Unit Testing
- Application validation ✅
- Member validation ✅
- Progress calculations ✅
- Status transition logic ✅
- API response helpers ✅

## Integration Testing
- Application creation workflow ✅
- Applicant submission workflow ✅
- Dashboard workflow ✅
- Authentication workflow ✅

## Testing Infrastructure
- Jest configured ✅
- Supertest configured ✅
- Express app export for testing ✅
- Test database isolation ✅
- Upload isolation ✅

## CI / Automation
- Automated test execution ✅
- GitHub Actions CI ✅

---

# Sprint 6 🚧 AI Passport Processing

## Phase 1 - Passport Analysis API ✅

### OpenAI Vision Integration
- OpenAI API setup ✅
- Environment variable configuration ✅
- OpenAI service module ✅

### Passport Extraction
- Passport number extraction ✅
- Full name extraction ✅
- Nationality extraction ✅
- Date of birth extraction ✅
- Gender extraction ✅
- Issue date extraction ✅
- Expiry date extraction ✅
- Issuing country extraction ✅

### API Endpoint
- POST /api/passport/analyse ✅
- Upload validation reuse ✅
- Structured JSON response ✅
- Error handling ✅

### Testing
- Passport analysis endpoint tests ✅ Manual
- OpenAI integration verified ✅
- Real passport extraction verified ✅
- Mock OpenAI responses ⬜

---

## Phase 2 - Member Autofill (Current Phase)

### Database
- Passport number field ⬜
- Nationality field ⬜
- Date of birth field ⬜
- Gender field ⬜
- Passport issue date field ⬜
- Passport expiry date field ⬜
- Passport issuing country field ⬜
- Last passport scan timestamp ⬜

### Member Creation Improvements
- Scan passport button ⬜
- Analyse passport from member page ⬜
- Auto-populate member form ⬜
- Preview extracted data ⬜
- Edit extracted values before save ⬜

### AI Metadata
- Confidence score ⬜
- Extraction success/failure status ⬜
- Last passport scan timestamp ⬜

---

## Phase 3 - Verification

### Comparison Engine
- Passport vs member comparison ⬜
- Name mismatch detection ⬜
- Nationality mismatch detection ⬜
- Date of birth mismatch detection ⬜
- Passport expiry warnings ⬜

### Dashboard
- Verification badges ⬜
- AI extraction status ⬜
- Review queue ⬜

---

## Phase 4 - AWS Evaluation & Production Readiness

### Textract AnalyzeID Investigation
- Research AWS Textract AnalyzeID for passports ⬜
- Compare OpenAI Vision vs Textract accuracy ⬜
- Compare API costs ⬜
- Compare response structures ⬜
- Evaluate confidence scoring ⬜
- Proof-of-concept with sample passports ⬜

### Future Architecture
- OpenAI-only extraction strategy ⬜
- Textract-only extraction strategy ⬜
- Hybrid Textract + OpenAI validation strategy ⬜
- AWS deployment architecture review ⬜

### Decision
- Select long-term passport extraction engine ⬜

---

# Sprint 7 🚧 End-to-End Testing & UX

## Playwright
- Playwright setup ⬜
- Login smoke test ⬜
- Application creation test ⬜
- Applicant submission test ⬜
- Dashboard test ⬜

## UI Improvements
- Loading indicators ⬜
- Better validation feedback ⬜
- Empty states ⬜
- Dashboard polish ⬜
- Mobile responsiveness review ⬜

---

# Sprint 8 🚧 Review Workflow

## Status Flow
- Under Review ✅
- Approved ✅
- Closed ✅
- Rejected ⬜
- Amendments Required ⬜

## Review Features
- Internal notes ⬜
- Review comments ⬜
- Decision history ⬜
- Audit trail ⬜

---

# Sprint 9 🚧 Document Centre

## Documents
- Passport uploads ✅
- Passport viewing ✅
- Passport replacement ⬜
- Supporting evidence uploads ⬜
- Additional documents ⬜

## Admin
- Download documents ⬜
- Audit history ⬜

---

# Sprint 10 🚧 Security Hardening

## Credentials
- Environment variables ⬜
- Remove hard-coded admin credentials ⬜

## Authentication
- Password hashing ⬜
- Session hardening ⬜

## Authorisation
- Role-based permissions ⬜

## Upload Security
- Virus scanning ⬜
- Secure document storage ⬜

---

# Future Enhancements

## Reporting
- PDF export
- Excel export
- CSV export

## Operations
- Home Office preparation workflow
- Venue management
- Sponsor management

## Platform
- Multi-user support
- AWS migration

---

# Immediate Next Task

## AI Passport Processing Phase 1

### Goal
Upload a passport image and receive structured JSON extracted by OpenAI Vision.

### Target Endpoint

POST /api/passport/analyse

### Expected Response

```json
{
  "success": true,
  "data": {
    "passportNumber": "123456789",
    "fullName": "JOHN SMITH",
    "nationality": "GBR",
    "dateOfBirth": "1990-01-01",
    "gender": "M",
    "issueDate": "2020-01-01",
    "expiryDate": "2030-01-01",
    "issuingCountry": "United Kingdom"
  }
}
```

### Notes
- No database changes yet.
- No UI changes yet.
- Prove extraction works first.
- Autofill workflow comes afterwards.