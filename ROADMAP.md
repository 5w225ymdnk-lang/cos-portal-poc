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
- [x] Application search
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

### Member Management
- [ ] Edit existing member records
- [ ] Replace uploaded passport files
- [ ] View passport file from dashboard
- [ ] Download uploaded passport file
- [ ] Member submission timestamps

### Application Status
- [ ] Draft
- [ ] In Progress
- [ ] Submitted
- [ ] Under Review
- [ ] Approved
- [ ] Closed

### Dashboard Enhancements
- [ ] Sort applications
- [ ] Filter applications
- [ ] Search members
- [ ] Application statistics
- [ ] Member statistics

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
- [ ] Virus scanning strategy
- [ ] Rate limiting
- [ ] Application audit logging

### Infrastructure Security
- [ ] Secrets management
- [ ] Environment separation
- [ ] Secure backups
- [ ] Data retention policies

---

# Sprint 6 - AWS Migration

### Terraform
- [ ] Create Terraform project
- [ ] Modular infrastructure definitions
- [ ] Environment support (dev/test/prod)
- [ ] Remote Terraform state

### Storage
- [ ] Replace local uploads folder
- [ ] Deploy Amazon S3
- [ ] Upload passport files directly to S3
- [ ] Generate secure file URLs
- [ ] Restrict public access

### Database
- [ ] Migrate SQLite to DynamoDB
- [ ] Create application table
- [ ] Create member table
- [ ] Configure backups
- [ ] Configure point-in-time recovery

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
- [ ] Backup testing
- [ ] Disaster recovery plan
- [ ] Performance testing
- [ ] Load testing

---

# Future Nice-to-Haves

### Applicant Experience
- [ ] Save and continue later
- [ ] Email notifications
- [ ] Submission confirmation emails
- [ ] Applicant activity timeline

### Venue Management
- [ ] Venue CRUD
- [ ] Reusable venue library
- [ ] Tour itinerary management

### Reporting
- [ ] Export to CSV
- [ ] Export to Excel
- [ ] Export CoS summary PDF
- [ ] Dashboard analytics

### Compliance
- [ ] Document retention schedules
- [ ] GDPR workflows
- [ ] Right-to-erasure support
- [ ] Data export requests