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

## Phase 4.2 - Passport Management

### Passport Files
- [ ] View uploaded passport file
- [ ] Download passport file
- [ ] Validate uploaded file exists
- [ ] Display uploaded file name
- [ ] Replace uploaded passport file

---

## Phase 4.3 - Status & Audit Trail

### Member Tracking
- [ ] Member created timestamp
- [ ] Member modified timestamp
- [ ] Last updated display

### Application Tracking
- [ ] Draft
- [ ] In Progress
- [ ] Submitted
- [ ] Under Review
- [ ] Approved
- [ ] Closed

---

## Phase 4.4 - Dashboard Improvements

### Search & Filtering
- [ ] Filter applications by status
- [ ] Sort applications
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
- [ ] Data retention policies
- [ ] Environment configuration
- [ ] Secrets management

---

# Sprint 6 - AWS Migration

### Terraform
- [ ] Create Terraform project
- [ ] Modular infrastructure definitions
- [ ] Environment support (dev/test/prod)
- [ ] Remote Terraform state

### Storage
- [ ] Replace local uploads directory
- [ ] Deploy Amazon S3
- [ ] Upload passport files to S3
- [ ] Secure file access
- [ ] Restrict public access

### Database
- [ ] Migrate SQLite to DynamoDB
- [ ] Create applications table
- [ ] Create members table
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
- [ ] Standardise earnings to GBP (£)
- [ ] Display GBP (£) in all forms
- [ ] Currency validation
- [ ] Optional future support for USD/EUR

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