# Functional Requirements Specification (FRS)
**Project:** Skill-Link MERN Platform  
**Version:** 1.0.0  

## 1. Project Overview
The Skill-Link platform is a MERN-based marketplace designed to bridge the gap between service seekers (End-Users) and skilled experts (Professionals) in niche industries like beauty, design, photography, and hospitality.

## 2. User Roles
- **End-User:** Can browse services, view basic profiles, and book professionals.
- **Professional:** Can list services, upload credentials for verification, and manage a professional portfolio.

## 3. Core Requirements

### 3.1 Authentication & Authorization
- **Unified Auth:** Secure registration and login for both user types.
- **Access Control:** - Public: Landing page and professional discovery.
  - Private: Detailed profile views, contact information, and booking features.
- **Session Management:** Implementation of JWT (JSON Web Tokens) for persistent login states.

### 3.2 Professional Onboarding
- **Category Selection:** Professionals must categorize themselves (Beautician, Interior Design, Photography, or Hotel).
- **Verification Workflow:** Mandatory upload of "Skill Validation Certificates" during registration.
- **Account Status:** Professional accounts remain "Pending" until the admin verifies the uploaded documents.

### 3.3 Search & Discovery
- **Global Search:** Users can search for professionals via keywords or categories.
- **Dashboard:** A dynamic feed displaying high-rated professionals filtered by service type.

## 4. Non-Functional Requirements
- **Security:** Password hashing using `bcrypt`.
- **Scalability:** Modular backend architecture to add more professional categories in the future.
- **Responsiveness:** Mobile-first design to ensure accessibility across all devices.