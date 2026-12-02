# COS Portal Roadmap

## Sprint 1 - Core Application Creation ✅

### Application Management
- Create application workflow ✅
- Generate applicant magic links ✅
- Application dashboard ✅
- Application progress tracking ✅
- Application deletion ✅

### Applicant Workflow
- Applicant dashboard ✅
- Add member workflow ✅
- Edit member workflow ✅
- Member deletion ✅

---

## Sprint 2 - Validation & Data Quality ✅

### Application Validation
- Required application fields ✅
- Member count validation ✅
- Contact validation ✅

### Member Validation
- Required member fields ✅
- Travel information validation ✅
- Engagement information validation ✅
- Passport information validation ✅

### Testing
- Validation test coverage ✅
- Shared test fixtures ✅

---

## Sprint 3 - Passport Upload & AI Extraction ✅

### Passport Upload
- Passport file upload ✅
- File type validation ✅
- File size validation ✅
- Passport file viewing ✅

### AI Processing
- Passport OCR extraction ✅
- Automatic field population ✅
- Scan error handling ✅
- Scan status tracking ✅

### Metadata
- Passport scan timestamp ✅
- Passport scan status ✅
- Passport scan error logging ✅

---

## Sprint 4 - Member Management Improvements ✅

### Member Editing
- Full edit workflow ✅
- Created timestamp ✅
- Updated timestamp ✅

### Passport Management
- Passport metadata display ✅
- Passport upload visibility ✅

---

## Sprint 5 - Application Status Workflow ✅

### Status Management
- Draft status ✅
- In Progress status ✅
- Submitted status ✅
- Under Review status ✅
- Approved status ✅
- Closed status ✅

### Status Controls
- Status transitions ✅
- Status validation ✅

---

## Sprint 6 - Passport Review & Compliance ✅

### Expiry Monitoring
- Passport expiry classification ✅
- Passport expiry warnings ✅
- Dashboard expiry indicators ✅
- Expired passport detection ✅
- Application alerts for expired passports ✅
- Approval blocking for expired passports ✅

### Administrative Review
- Passport review status ✅
- Mark passport accepted ✅
- Mark passport requires review ✅

### Dashboard
- Passport health summary ✅
- Passport status badges ✅

### Quality Assurance
- Full end-to-end compliance testing ✅

---

## Sprint 7 - Hosted MVP & Cloud Storage

### Hosting

- Create Render account ⬜
- Connect GitHub repository to Render ⬜
- Configure automatic deployment from main branch ⬜
- Configure environment variables ⬜
- Verify passport scan workflow in hosted environment ⬜
- Verify all automated tests pass in hosted environment ⬜

### Cloud Storage

Decision:
- Cloudflare R2 for all uploaded files ✅

Infrastructure:

- Create Cloudflare account ✅
- Create Cloudflare R2 bucket ✅
- Configure R2 API credentials ⬜
- Configure development environment variables ⬜
- Verify connectivity from application ⬜

Bucket:

- cos-portal-poc-bucket ✅

### Storage Abstraction

- Create storage abstraction layer ✅
- Refactor passport scan workflow to use storage abstraction ✅
- Decouple application code from local filesystem ✅
- Prepare application for cloud storage migration ✅

### Application File Structure

- One cloud folder per application ⬜
- Generate stable storage key from application ID ⬜
- Store cloud object path in database ⬜
- Support future supporting documents ⬜

Example:

COS-123456-Test-Band/
├── application.xlsx
├── passport-member-001.jpg
├── passport-member-002.jpg
└── passport-member-003.jpg

### Passport Optimisation

- Introduce upload optimisation pipeline ✅
- Automatically convert uploaded files to standard format ✅
- Resize oversized passport images ✅
- Standardise images to 72 DPI ✅
- Strip image metadata ✅
- Reduce AI processing payload size ✅

### Passport Storage

- Replace uploads directory with Cloudflare R2 ⬜
- Upload passport files through storage abstraction ⬜
- Store object keys instead of local filenames ⬜
- Verify passport scan workflow from cloud storage ⬜

### Admin Document Access

- Display passport file links from dashboard ⬜
- Display uploaded application file links ⬜
- Open files directly from admin portal ⬜
- Show storage status for uploaded documents ⬜
- Handle missing files gracefully ⬜

### Email Foundations

Decision:
- Resend for future email capability ✅

Preparation only:

- Create email service abstraction ⬜
- Define notification events ⬜
- Define approval/rejection workflows ⬜

### Success Criteria

- Application available via public URL ⬜
- Passport uploads stored in cloud storage ⬜
- Files survive redeployment ⬜
- Admin can view passport documents ⬜
- Admin can view application documents ⬜
- Passport AI workflow operational in hosted environment ⬜
- No dependency on persistent local filesystem ⬜

---

## Future Enhancements

### Passport Compliance
- Review notes ⬜
- Review audit history ⬜

### Reporting
- Compliance reporting ⬜
- Export workflows ⬜
- Home Office submission automation ⬜

### User Management
- Multiple administrator accounts ⬜
- Role-based permissions ⬜
- User activity history ⬜

### Platform Enhancements
- Dashboard analytics ⬜
- Application archive workflow ⬜
- Notification system ⬜
- Email updates and reminders ⬜