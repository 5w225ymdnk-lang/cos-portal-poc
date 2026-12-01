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

#### Member Edit Workflow
- Display passport scan timestamp ✅
- Display passport verification status ✅

#### AI Metadata
- Extraction success/failure status ✅

---

## Phase 3 - Passport Review & Compliance

### Expiry Monitoring
- Passport expiry classification ✅
- Passport expiry warnings ✅
- Dashboard expiry indicators ✅
- Expired passport detection ✅
- Application alerts for expired passports ⬜
- Approval blocking for expired passports ⬜

### Administrative Review
- Passport review status ✅
- Mark passport accepted ✅
- Mark passport requires review ✅
- Review notes ⬜
- Review audit history ⬜

### Dashboard
- Passport health summary ✅
- Passport status badges ⬜
- Application alert banners for passport issues ⬜
- Passport review queue ⬜
- Filter applications with passport issues ⬜

### Data Quality
- Missing passport fields warning ⬜
- Missing travel information warning ⬜
- Missing engagement information warning ⬜
- Incomplete application data warnings ⬜

### Member Review Workflow
- Review status visible on member page ⬜
- Passport acceptance badge ⬜
- Passport review notes display ⬜
- Passport issue alerts ⬜

---

## Phase 4 - AWS Infrastructure Migration & Production Readiness

### Storage Migration

#### Amazon S3
- Design document storage architecture ⬜
- Replace local uploads with S3 ⬜
- Passport uploads stored in S3 ⬜
- Supporting evidence uploads stored in S3 ⬜
- Additional documents stored in S3 ⬜
- Secure file access strategy ⬜
- Signed URL downloads ⬜
- S3 lifecycle policies ⬜

### Database Migration

#### Amazon DynamoDB
- DynamoDB schema design ⬜
- Application data model ⬜
- Member data model ⬜
- Status history model ⬜
- Passport metadata model ⬜
- Database abstraction layer ⬜
- Migration strategy from SQLite ⬜
- DynamoDB implementation ⬜
- Migration testing ⬜

### Production Readiness

#### Infrastructure
- Environment separation ⬜
- Development environment ⬜
- Production environment ⬜
- Secrets management ⬜
- Monitoring & logging ⬜
- Backup & recovery strategy ⬜

### Architecture Decisions

- OpenAI Vision as passport extraction engine ✅
- Amazon S3 as document storage ⬜
- Amazon DynamoDB as primary database ⬜

---

# Sprint 7 🚧 AWS Platform Migration

## Migration Execution

### S3 Rollout
- Migrate existing uploads ⬜
- Update upload APIs ⬜
- Update document viewing APIs ⬜
- Update document download APIs ⬜
- Regression testing ⬜

### DynamoDB Rollout
- Implement repository layer ⬜
- Replace SQLite queries ⬜
- Application migration testing ⬜
- Member migration testing ⬜
- Performance validation ⬜

### Deployment
- AWS deployment pipeline ⬜
- Environment configuration ⬜
- Production readiness review ⬜

---

# Sprint 8 🚧 End-to-End Testing & UX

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

# Sprint 9 🚧 Review Workflow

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

# Sprint 10 🚧 Document Centre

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

# Sprint 11 🚧 Security Hardening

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

---

# Immediate Next Task

## Sprint 6 Phase 2

### Goal

Complete the AI-assisted member workflow and passport metadata visibility.

### Next Priorities

1. Extraction success/failure status
2. Display passport scan timestamp
3. Display passport verification status

### Success Criteria

- AI scan triggered automatically on upload
- Validation enforced on all mandatory fields
- Passport scan timestamp visible to admins
- Extraction status tracked and displayed
- Verification status visible to admins
- Single streamlined passport workflow

### After Sprint 6

1. Amazon S3 migration
2. Amazon DynamoDB migration
3. Production infrastructure foundation
4. End-to-end Playwright testing