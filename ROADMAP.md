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

## Sprint 7 - Infrastructure & Production Readiness ⬜

### Deployment
- Deploy application to Heroku (or similar platform) ⬜
- Configure production environment variables ⬜
- Configure production domain ⬜
- Enable HTTPS ⬜

### CI/CD
- Automated test execution on push ⬜
- Automated deployment pipeline ⬜
- Continuous deployment to Heroku ⬜
- Deployment rollback strategy ⬜

### AWS Storage Architecture
- Create S3 application storage bucket ⬜
- Replace local passport storage with S3 ⬜
- Secure passport file access ⬜
- Store passports by application folder ⬜
- Store generated application exports in S3 ⬜

### Application Export Package
- Generate application spreadsheet export ⬜
- Generate application submission package ⬜
- Upload generated exports to S3 ⬜
- Store passports and application export together ⬜

### Suggested S3 Structure

```text
applications/

└── Band Name/
    ├── passports/
    │   ├── member-1.jpg
    │   ├── member-2.jpg
    │   └── ...
    │
    └── exports/
        ├── application.xlsx
        └── application.pdf
```

### Image Optimisation
- Compress uploaded passport images ⬜
- Optimise image dimensions for storage ⬜
- Reduce storage footprint while preserving readability ⬜

### Secrets & Configuration
- Move OpenAI API key to AWS Secrets Manager ⬜
- Centralise production secrets management ⬜
- Remove production secrets from local configuration ⬜
- Rotate secrets and access keys ⬜

### Database
- Evaluate PostgreSQL vs DynamoDB ⬜
- Select production database platform ⬜
- Implement production database migration ⬜
- Backup and restore process ⬜
- Document disaster recovery process ⬜

### Security Hardening
- Replace hardcoded admin credentials ⬜
- Hash and salt administrator passwords ⬜
- Secure session cookies ⬜
- Configure secure session secret management ⬜
- Secure S3 bucket policies ⬜
- Enforce least-privilege IAM permissions ⬜
- Review file upload security ⬜
- Review authentication and authorisation model ⬜
- Add audit logging for administrative actions ⬜
- Security review before production launch ⬜

### Monitoring & Operations
- Application error logging ⬜
- Centralised log collection ⬜
- Health check endpoint ⬜
- Operational monitoring ⬜
- Uptime monitoring ⬜
- Alerting strategy ⬜

### Cost Control
- Remain within AWS Free Tier ⬜
- Estimate monthly storage costs ⬜
- Estimate monthly request costs ⬜
- Estimate monthly database costs ⬜
- Estimate monthly AI processing costs ⬜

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