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
- [x] Travel validation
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

## Phase 4.3 - Application Lifecycle ✅

### Status Workflow
- [x] Application status field
- [x] Draft status
- [x] In Progress status
- [x] Auto-submit when member count reached
- [x] Submitted status
- [x] Admin status dropdown
- [x] Manual status updates
- [x] Under Review status
- [x] Approved status
- [x] Closed status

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
- [ ] Submitted applications
- [ ] Applications under review
- [ ] Approved applications

---

# Sprint 5 - Quality Engineering & Testing

## API Testing
- [ ] Jest setup
- [ ] Supertest setup
- [ ] Application endpoint tests
- [ ] Member endpoint tests
- [ ] Authentication endpoint tests
- [ ] Status workflow tests
- [ ] Passport endpoint tests

## Unit Testing
- [ ] Validation tests
- [ ] Progress calculation tests
- [ ] Status calculation tests
- [ ] Utility/helper tests
- [ ] Authentication tests

## Integration Testing
- [ ] Application creation flow
- [ ] Applicant workflow
- [ ] Member lifecycle workflow
- [ ] Status lifecycle workflow
- [ ] Passport upload workflow
- [ ] Dashboard workflow

## UI Testing
- [ ] Applicant dashboard tests
- [ ] Application form tests
- [ ] Member form tests
- [ ] Dashboard tests
- [ ] Login page tests
- [ ] End-to-end user journey tests

---

# Sprint 6 - Security Hardening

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
- [ ] Applicant ownership verification

### Data Protection
- [ ] Secrets management
- [ ] Secure backups
- [ ] Environment configuration
- [ ] Data retention policies

---

# Sprint 7 - AWS Migration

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
- [ ] Applications table
- [ ] Members table
- [ ] Automated backups
- [ ] Point-in-time recovery

### Security
- [ ] IAM roles
- [ ] Least-privilege permissions
- [ ] Encryption at rest
- [ ] Encryption in transit

---

# Sprint 8 - Production Readiness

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
- [ ] Performance testing
- [ ] Load testing
- [ ] Disaster recovery plan
- [ ] Backup testing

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
- [x] Earnings stored as numeric value
- [x] Standardised currency as GBP (£)
- [ ] Currency formatting throughout portal
- [ ] Optional support for USD / EUR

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

# Current Status

✅ Sprint 1 Complete  
✅ Sprint 2 Complete  
✅ Sprint 3 Complete  
✅ Sprint 4 Complete  
🟡 Sprint 5 Next

## Recommended Next Feature

### Dashboard Status Filtering

Add:

- All
- Draft
- In Progress
- Submitted
- Under Review
- Approved
- Closed

This is a relatively small feature and will immediately improve usability before moving into the testing phase.