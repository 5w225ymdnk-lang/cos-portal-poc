# CoS Portal POC Roadmap

## Sprint 1 - Application Foundation ✅

### Applicant Management
- [x] Create application
- [x] Generate unique application ID
- [x] Generate applicant access token
- [x] Create member records
- [x] Store application data in SQLite
- [x] Store uploaded passport files locally

### Progress Tracking
- [x] Member completion tracking
- [x] Progress bar
- [x] Required member count tracking
- [x] Application completion percentage

---

## Sprint 2 - Applicant Experience ✅

### Applicant Portal
- [x] Private applicant dashboard
- [x] Token-based access
- [x] View only own application
- [x] View submitted members
- [x] Edit submitted members
- [x] Add additional members
- [x] Return to application dashboard after submission

### Validation
- [x] Required field validation
- [x] Email validation
- [x] Member count validation
- [x] Travel date validation
- [x] Passport upload validation

### Travel Information
- [x] First UK entry date
- [x] Final UK exit date
- [x] Ireland arrival question
- [x] UK re-entry question
- [x] Additional travel notes workflow

---

## Sprint 3 - Administration ✅

### Authentication
- [x] Admin login page
- [x] Session authentication
- [x] Protected dashboard
- [x] Auth check endpoint (`/api/auth/me`)
- [x] Logout workflow

### Application Management
- [x] View all applications
- [x] Search applications
- [x] Delete applications
- [x] Delete associated members
- [x] Progress reporting
- [x] Draft application support

### Data Management
- [x] Member CRUD
- [x] Application CRUD
- [x] File uploads
- [x] Application token lookup

---

# Sprint 4 - Data Quality & Workflow

## Phase 4.1 - Member Editing ✅

### Member Management
- [x] Edit existing member records
- [x] Edit travel information
- [x] Edit earnings
- [x] Edit show count
- [x] Edit travel notes
- [x] Return to applicant dashboard after edit

---

## Phase 4.2 - Passport Management ✅

### Passport Files
- [x] View uploaded passport file
- [ ] Display uploaded file name
- [ ] Replace uploaded passport file
- [ ] Download passport file
- [ ] Validate uploaded file exists

---

## Phase 4.3 - Application Lifecycle 🚧

### Status Workflow
- [x] Application status field
- [x] Draft status
- [x] In Progress status
- [x] Admin status dropdown
- [x] Manual status updates

### Remaining Lifecycle Work
- [ ] Auto-submit when required member count reached
- [ ] Submitted status automation
- [ ] Under Review workflow
- [ ] Approved workflow
- [ ] Closed workflow

---

## Phase 4.4 - Audit Trail

### Member Tracking
- [ ] Member created timestamp
- [ ] Member modified timestamp
- [ ] Last updated display

### Application Tracking
- [ ] Application created timestamp display
- [ ] Application updated timestamp
- [ ] Activity history

---

## Phase 4.5 - Dashboard Improvements

### Search & Filtering
- [ ] Filter applications by status
- [ ] Sort applications by status
- [ ] Sort applications by creation date
- [ ] Search members
- [ ] Dashboard statistics

### Reporting
- [ ] Total applications
- [ ] Total members
- [ ] Complete applications
- [ ] Applications awaiting completion

---

# Sprint 5 - Security Hardening

### Authentication
- [ ] Move admin credentials to environment variables
- [ ] Password hashing (bcrypt)
- [ ] Role-based access controls
- [ ] Session security improvements
- [ ] CSRF protection

### Application Security
- [ ] File type validation
- [ ] File size limits
- [ ] Rate limiting
- [ ] Audit logging
- [ ] Applicant ownership verification on member edits

### Data Protection
- [ ] Secure backups
- [ ] Environment configuration
- [ ] Secrets management
- [ ] Data retention policies

---

# Sprint 6 - AWS Migration

### Terraform
- [ ] Terraform project
- [ ] Modular infrastructure
- [ ] Environment support (dev/test/prod)
- [ ] Remote Terraform state

### Storage
- [ ] Replace local uploads folder
- [ ] Amazon S3 integration
- [ ] Secure document storage
- [ ] Signed URL access
- [ ] Lifecycle policies

### Database
- [ ] Migrate SQLite to DynamoDB
- [ ] Application table
- [ ] Member table
- [ ] Automated backups
- [ ] Point-in-time recovery

### Security
- [ ] IAM roles
- [ ] Least privilege permissions
- [ ] Encryption at rest
- [ ] Encryption in transit

---

# Sprint 7 - Production Readiness

### Monitoring
- [ ] CloudWatch logging
- [ ] Error monitoring
- [ ] Health checks
- [ ] Uptime monitoring

### Deployment
- [ ] CI/CD pipeline
- [ ] Automated deployments
- [ ] Rollback strategy
- [ ] Production environment

### Reliability
- [ ] Disaster recovery plan
- [ ] Backup testing
- [ ] Performance testing
- [ ] Load testing

---

# Future Improvements

### Applicant Experience
- [ ] Save and continue later
- [ ] Email notifications
- [ ] Submission confirmations
- [ ] Applicant activity timeline

### Venue Management
- [ ] Venue CRUD
- [ ] Reusable venue library
- [ ] Tour itinerary management

### Financial Information
- [x] Earnings captured
- [x] Store earnings as numeric value
- [x] Standardise currency as GBP (£)
- [ ] Display currency formatting throughout portal
- [ ] Optional future support for USD / EUR

### Reporting
- [ ] CSV export
- [ ] Excel export
- [ ] CoS summary PDF
- [ ] Dashboard analytics

### Compliance
- [ ] GDPR workflows
- [ ] Data export requests
- [ ] Data deletion requests
- [ ] Document retention schedules

---

# Current Project Status

✅ Sprint 1 Complete  
✅ Sprint 2 Complete  
✅ Sprint 3 Complete  
✅ Sprint 4.1 Complete  
✅ Sprint 4.2 Complete  
🚧 Sprint 4.3 In Progress

## Recommended Next Feature

**Auto-submit applications when required member count is reached**

Current flow:

```text
Draft
↓
In Progress
↓
(Admin changes manually)
Submitted
```

Target flow:

```text
Draft
↓
In Progress
↓
Required member count reached
↓
Submitted
↓
Under Review
↓
Approved
↓
Closed
```