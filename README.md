
# Cynbit Smart Project Advisor

A full-stack web application that helps businesses explore
technology solutions and generate structured project roadmaps.

## Features

- Interactive technology service selection
- Project requirements questionnaire
- Rule-based technology recommendations
- Estimated project cost and development timeline
- Budget and timeline feasibility analysis
- Structured development roadmap
- Downloadable PDF reports
- Supabase PostgreSQL database integration
- Optional consent-based data storage
- Responsive modern user interface

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Supabase PostgreSQL
- jsPDF

## Getting Started

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Create a `.env.local` file.
4. Configure the following environment variables:

   SUPABASE_URL=your_project_url

   SUPABASE_SECRET_KEY=your_secret_key

5. Start the application using `npm run dev`.
6. Open http://localhost:3000.

## API Endpoints

- GET /api/recommend - API information and supported services.
- POST /api/recommend - Generate a project recommendation.

## Data Privacy

Project requirements are stored only when users explicitly
provide consent. Database credentials remain server-side.

## Validation

- Production build successful
- TypeScript validation completed
- Database insertion verified
- Consent-based storage verified

## Disclaimer

This application is an independent internship assessment
prototype. Cost and timeline estimates are indicative and
do not represent official commercial quotations.
