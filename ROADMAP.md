# CoS Portal Roadmap

## Current Status

### Sprint 1 ✅ Foundation

#### Admin
- Application creation ✅
- Application search ✅
- Application deletion ✅
- Admin dashboard ✅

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
- Country of birth validation ✅
- Identity field validation ✅
- Home address validation ✅
- Job information validation ✅
- Show count validation ✅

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

# Sprint 6 🚧 AI Passport Processing (Current Sprint)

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

### Verification
- Real passport successfully analysed ✅
- OpenAI integration verified ✅

---

## Phase 2 - Smart Member Creation ✅

### Workflow

```text
Create Member
        ↓
Upload Passport
        ↓
Automatic AI Scan
        ↓
Identity Details Auto-Populated
        ↓
User Reviews / Edits
        ↓
User Completes Travel Information
        ↓
User Completes Engagement Information
        ↓
Save Member
```

### Passport Identity Autofill

#### Auto-populated From Passport
- Full name ✅
- Nationality ✅
- Date of birth ✅
- Gender ✅
- Passport number ✅
- Passport issue date ✅
- Passport expiry date ✅
- Issuing country ✅
- Place of birth ✅

#### Manual Entry
- Country of birth ✅

#### Editable After Scan
- Full name ✅
- Nationality ✅
- Date of birth ✅
- Gender ✅
- Passport details ✅

### User Entered Information

#### Home Address
- Home address ✅

#### Travel Information
- First entry date ✅
- Final exit date ✅
- Travelling from Ireland ✅
- Re-entering UK ✅
- Travel notes ✅

#### Engagement Information
- Job title ✅
- Number of UK shows ✅
- Earnings ✅

### Validation & Data Quality
- Country of birth required ✅
- Identity details required ✅
- Home address required ✅
- Travel information required ✅
- Engagement information required ✅
- Frontend validation ✅
- Server-side validation ✅

### AI Metadata
- Automatic scan on upload ✅
- Passport analysis endpoint ✅
- Structured passport response ✅
- passportScannedAt timestamp ✅
- Passport scan audit trail ✅
- Extraction success/failure status ⬜

### Test Coverage
- Member validation tests ✅
- Member API tests ✅
- Status workflow tests ✅
- Dashboard workflow tests ✅
- Applicant submission workflow tests ✅
- Regression testing ✅

### Remaining Work

#### UX Cleanup
- Remove legacy "Scan Passport With AI" button ⬜
- Remove redundant manual passport scan workflow ⬜
- Passport upload becomes the only scan trigger ⬜

#### Member Edit Workflow
- Display passport scan timestamp ⬜
- Display passport verification status ⬜

#### AI Metadata
- Extraction success/failure status ⬜

---

## Phase 3 - Passport Verification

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
- Passport AI workflow test ⬜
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
- Environment variables ✅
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

## Sprint 6 Phase 2

### Goal

Complete the AI-assisted member workflow and passport metadata visibility.

### Next Priorities

1. Extraction success/failure status
2. Display passport scan timestamp
3. Display passport verification status
4. Remove legacy passport scan workflow
5. Make passport upload the only scan trigger

### Success Criteria

- AI scan triggered automatically on upload
- Validation enforced on all mandatory fields
- Passport scan timestamp visible to admins
- Extraction status tracked and displayed
- Single streamlined passport workflow