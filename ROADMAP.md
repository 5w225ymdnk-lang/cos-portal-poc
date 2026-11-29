# CoS Portal - Product Roadmap

## Vision

Create a secure, self-service Certificate of Sponsorship (CoS) management platform that allows administrators to manage applications and applicants to submit and maintain information through secure magic-link access.

---

# ✅ Sprint 1 - Core MVP (Complete)

## Database

- [x] SQLite database
- [x] Applications table
- [x] Members table
- [x] Automatic application IDs

## Application Creation

- [x] Create application form
- [x] Generate application records
- [x] Store contact details
- [x] Store venue information
- [x] Store member counts

## Member Management

- [x] Add members
- [x] View members
- [x] Delete members
- [x] Passport uploads

## Dashboard

- [x] Application listing
- [x] Progress tracking
- [x] Search applications
- [x] Delete applications

## Drafts

- [x] Save draft applications
- [x] Resume draft applications

---

# ✅ Sprint 2 - Admin Portal & Security (Complete)

## Authentication

- [x] Admin login
- [x] Session management
- [x] Logout
- [x] Protected APIs

## Magic Links

- [x] UUID token generation
- [x] Unique access links
- [x] Token validation
- [x] Invalid token handling

## Dashboard

- [x] Dashboard as root route
- [x] Application status display
- [x] Progress bars
- [x] Copy magic links
- [x] Open application links

## Security Improvements

- [x] Admin protected delete actions
- [x] Session checks
- [x] Token validation

---

# ✅ Sprint 2.5 - Applicant Portal (Complete)

## Applicant Dashboard

- [x] Applicant dashboard page
- [x] Magic links open dashboard
- [x] Progress display
- [x] Member count display
- [x] Completion tracking

## Applicant Workflow

- [x] Applicant dashboard
- [x] Add member button
- [x] Back to dashboard navigation
- [x] Redirect after save

## User Experience

- [x] Separate admin and applicant experiences
- [x] Dashboard → Application workflow
- [x] Clear user journey

---

# 🚧 Sprint 3 - Member Management & UX

## Member Details

- [ ] Edit member information
- [ ] View individual member records
- [ ] Member detail page
- [ ] Replace passport uploads
- [ ] Delete uploaded passports

## Form Improvements

- [x] Labels instead of placeholders
- [x] Shared styling system
- [x] Passport number field removed
- [x] Passport expiry field removed
- [x] Travel date workflow improvements
- [x] Conditional travel fields
- [x] Job title helper tooltip
- [ ] Full country dropdown
- [ ] Additional field help text
- [ ] Better validation messages
- [ ] Required field indicators

## Applicant Experience

- [ ] Autosave member forms
- [ ] Save incomplete forms
- [ ] Unsaved changes warning
- [ ] Success notifications
- [ ] Mobile optimisation

---

# 🚧 Sprint 3.5 - UI Refresh

## Shared Design System

- [x] styles.css
- [x] Card-based layouts
- [x] Consistent form styling
- [x] Improved application.html UX

## Remaining Work

- [ ] Update login.html styling
- [ ] Update dashboard.html styling
- [ ] Update create-application.html styling
- [ ] Update applicant.html styling
- [ ] Consistent navigation styling
- [ ] Consistent button styling
- [ ] Responsive mobile layouts

---

# 🚀 Sprint 4 - Application Workflow

## Completion Process

- [ ] Mark application complete
- [ ] Completion review screen
- [ ] Application locking
- [ ] Submission confirmation page

## Status Tracking

- [ ] Draft
- [ ] Awaiting Information
- [ ] In Progress
- [ ] Completed
- [ ] Submitted
- [ ] Approved
- [ ] Rejected

## Internal Notes

- [ ] Staff notes
- [ ] Internal comments
- [ ] Application history log
- [ ] Activity timeline

---

# 🚀 Sprint 5 - Document Management

## File Handling

- [ ] Download uploaded passports
- [ ] Replace uploaded files
- [ ] Delete uploaded files
- [ ] Preview uploaded files

## Validation

- [ ] File type restrictions
- [ ] File size restrictions
- [ ] Missing document checks

## AI Document Processing

- [ ] Extract passport number from upload
- [ ] Extract passport expiry date
- [ ] Extract nationality
- [ ] Extract applicant name
- [ ] Passport expiry warnings
- [ ] Upload quality validation

## Exports

- [ ] PDF application pack
- [ ] Member roster export
- [ ] CSV export
- [ ] Audit report export

---

# 🚀 Sprint 6 - Security & Compliance

## Authentication

- [ ] Environment variables
- [ ] Remove hard-coded credentials
- [ ] bcrypt password hashing
- [ ] Password reset workflow
- [ ] Session expiry

## Security

- [ ] Helmet middleware
- [ ] CSRF protection
- [ ] Rate limiting
- [ ] Input sanitisation
- [ ] Upload virus scanning

## Access Control

- [ ] Fully protect dashboard.html
- [ ] Fully protect create-application.html
- [ ] Role-based permissions
- [ ] Audit logging

---

# 🚀 Sprint 6.5 - Cloud Infrastructure & Data Storage

## Infrastructure as Code

- [ ] Terraform repository structure
- [ ] Development environment
- [ ] Production environment
- [ ] Remote Terraform state

## File Storage

- [ ] AWS S3 bucket for passport uploads
- [ ] Private bucket access
- [ ] Server-side encryption
- [ ] File lifecycle policies
- [ ] S3 versioning

## Database Migration

- [ ] DynamoDB schema design
- [ ] Applications table
- [ ] Members table
- [ ] Access token indexes
- [ ] Migration from SQLite

## Security

- [ ] IAM least-privilege policies
- [ ] Secrets Manager integration
- [ ] Encryption at rest
- [ ] Encryption in transit
- [ ] Cloud audit logging

## Application Changes

- [ ] Store passport files in S3
- [ ] Remove local uploads folder dependency
- [ ] Replace SQLite with DynamoDB
- [ ] Environment-based configuration
- [ ] Production secrets management

## Backup & Recovery

- [ ] DynamoDB backups
- [ ] S3 backup strategy
- [ ] Disaster recovery testing
- [ ] Recovery procedures

---

# 🚀 Sprint 7 - Production Deployment

## Infrastructure

- [ ] Production environment
- [ ] HTTPS
- [ ] SSL certificate
- [ ] Reverse proxy
- [ ] Environment configuration

## Hosting

- [ ] VPS or Cloud deployment
- [ ] Monitoring
- [ ] Error logging
- [ ] Health checks

## Operations

- [ ] Disaster recovery plan
- [ ] Backup restoration testing
- [ ] Performance monitoring

---

# 🚀 Sprint 8 - Commercial Features

## Client Management

- [ ] Multiple organisations
- [ ] Client accounts
- [ ] Organisation branding

## Billing

- [ ] Subscription plans
- [ ] Stripe integration
- [ ] Usage tracking
- [ ] Invoicing

## Reporting

- [ ] Application analytics
- [ ] Usage dashboards
- [ ] Completion rates
- [ ] Exportable reports

---

# Operational Decision

Applicants do not receive automated recovery emails.

If an applicant loses access to their application, they must contact the administrator, who can locate and resend the existing magic link from the admin dashboard.

Automated email delivery and email recovery workflows are intentionally out of scope.

---

# Current Architecture

```text
ADMIN

login.html
    ↓
dashboard.html
    ├── Search Applications
    ├── Create Application
    ├── View Progress
    ├── Delete Applications
    └── Generate Magic Links

create-application.html

────────────────────────────

APPLICANT

applicant.html?token=xxxxx
    ├── View Progress
    ├── View Submitted Members
    ├── Add Member
    └── Completion Status

application.html?token=xxxxx
    ├── Personal Information
    ├── Travel Information
    ├── Engagement Information
    └── Passport Upload
```

---

# Future Production Architecture

```text
Frontend
    ↓
Node.js / Express
    ↓

────────────────────────

DynamoDB
    ├── Applications
    └── Members

S3
    └── Passport Uploads

────────────────────────

Terraform
    ├── DynamoDB
    ├── S3
    ├── IAM
    └── Environment Configuration
```

---

# Current Release Status

### Version

**v0.3.7 - Applicant Experience & UI Refresh**

### Completed

✅ Admin Portal  
✅ Magic Links  
✅ Applicant Dashboard  
✅ Member Submission  
✅ Progress Tracking  
✅ Session Authentication  
✅ SQLite Persistence  
✅ Passport Uploads  
✅ Shared CSS System  
✅ Improved Applicant Form  
✅ Travel Date Workflow  
✅ Conditional Form Fields

### Next Milestone

🎯 **v0.4.0 - Member Management**

Primary focus:

- Member editing
- Member detail pages
- Application completion workflow
- Full country dropdown
- Consistent styling across all pages
- Improved applicant experience
- Autosave foundations

Future focus:

- Security hardening
- Environment configuration
- Session security
- Deployment readiness