
# 🚀 Cynbit Smart Project Advisor

A full-stack project planning application that helps businesses identify suitable technology solutions, estimate development costs and generate structured implementation roadmaps.

![Next.js](https://img.shields.io/badge/Next.js-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)

## 🔗 Live Demo

- [Live Application](https://cynbit-smart-project-advisor.vercel.app)
- [Technical Report](./Cynbit_Technical_Report.pdf)

## 📌 Project Overview

Planning a software project requires identifying the right technology stack, budget, development timeline and implementation strategy.

Cynbit Smart Project Advisor simplifies this process by collecting business requirements and generating structured recommendations through a rule-based recommendation system.

## ✨ Key Features

- Interactive technology service selection
- Project requirements questionnaire
- Rule-based technology recommendations
- Project cost and timeline estimation
- Budget and timeline feasibility analysis
- Structured development roadmaps
- Downloadable PDF reports
- Supabase PostgreSQL integration
- Consent-based data storage
- Responsive and modern user interface

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Backend | Next.js API Routes |
| Database | Supabase PostgreSQL |
| PDF Generation | jsPDF |
| Deployment | Vercel |
| Version Control | Git and GitHub |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[Next.js Frontend]
    B --> C[Requirements Questionnaire]
    C --> D[Recommendation API]
    D --> E[Rule-Based Recommendation Engine]
    E --> F[Project Recommendations]
    F --> G[Roadmap and Cost Estimates]
    F --> H[PDF Report]
    D --> I{User Consent}
    I -->|Yes| J[Supabase PostgreSQL]
    I -->|No| K[Skip Data Storage]
```

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- Supabase account

### Installation

Clone the repository:

```bash
git clone https://github.com/KathikReddy/cynbit-smart-project-advisor.git
cd cynbit-smart-project-advisor
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root:

```env
SUPABASE_URL=your_project_url
SUPABASE_SECRET_KEY=your_secret_key
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm start
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/recommend` | Retrieve API information and supported services |
| POST | `/api/recommend` | Generate customized project recommendations |

## 🔐 Security and Data Privacy

- Project requirements are stored only with explicit user consent.
- Database credentials remain server-side.
- Sensitive credentials are configured through environment variables.
- Users can generate recommendations without consenting to data storage.

## 🧪 Validation

- [x] Production build successful
- [x] TypeScript validation completed
- [x] Database insertion verified
- [x] Consent-based storage verified

## 📄 Technical Documentation

The technical report includes architecture details, implementation information and development evidence.

[View Technical Report](./Cynbit_Technical_Report.pdf)

## ⚠️ Disclaimer

This application is an independent internship assessment prototype. Generated cost and timeline estimates are indicative and do not represent official commercial quotations.

## 👨‍💻 Developer

**Challa Sri Venkata Karthik Reddy**

Computer Science and Engineering | Full Stack Developer

- [GitHub](https://github.com/KathikReddy)
- [LinkedIn](https://www.linkedin.com/in/karthik-reddy-challa-b32856350/)
- [Email](mailto:challakarthikreddy34@gmail.com)

---

⭐ If you find this project useful, consider starring the repository.
