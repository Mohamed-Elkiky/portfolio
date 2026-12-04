# Mohamed Elkiky | Portfolio

[![CI](https://github.com/Mohamed-Elkiky/portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Mohamed-Elkiky/portfolio/actions/workflows/ci.yml)

My personal portfolio site, showcasing the software projects I've built, from a C++ ray tracer to full-stack Django marketplaces and reinforcement learning research.

**Live site:** coming soon

## Tech stack

| Area           | Tools                                                         |
| -------------- | ------------------------------------------------------------- |
| Framework      | [Next.js](https://nextjs.org) (App Router), React, TypeScript |
| Styling        | Tailwind CSS                                                  |
| Content        | MDX for project case studies                                  |
| Hosting        | AWS S3 + CloudFront, Route 53 for DNS, ACM for HTTPS          |
| Infrastructure | Terraform                                                     |
| CI/CD          | GitHub Actions (lint, type check, build, deploy via OIDC)     |
| Code quality   | ESLint, Prettier                                              |

## Getting started

### Prerequisites

- Node.js 20.9 or later (22 LTS recommended)
- npm

### Run locally

```bash
git clone https://github.com/Mohamed-Elkiky/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command                | What it does                                         |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Start the dev server with hot reload                 |
| `npm run build`        | Create a production build                            |
| `npm run start`        | Serve the production build locally                   |
| `npm run lint`         | Run ESLint                                           |
| `npm run typecheck`    | Run the TypeScript compiler without emitting files   |
| `npm run format`       | Format all files with Prettier                       |
| `npm run format:check` | Check formatting without changing files (used in CI) |

## Project structure

```
portfolio/
├── src/
│   ├── app/            # Routes, layouts and pages (App Router)
│   ├── components/     # Reusable UI components
│   ├── data/           # Typed data (projects, skills)
│   └── lib/            # Helpers (MDX loading, utilities)
├── content/
│   └── projects/       # MDX case studies, one per project
├── infra/              # Terraform for AWS (S3, CloudFront, Route 53, IAM)
├── public/             # Static assets (images, CV)
└── .github/workflows/  # CI and deploy pipelines
```

## Roadmap

- [x] Project setup (Next.js, TypeScript, Tailwind, ESLint, Prettier)
- [ ] Core pages: hero, projects, about, contact
- [ ] MDX case studies for each project
- [ ] AWS infrastructure with Terraform
- [ ] Automated deploys with GitHub Actions
- [ ] Interactive Three.js hero

## Contact

- GitHub: [Mohamed-Elkiky](https://github.com/Mohamed-Elkiky)
- LinkedIn: [mohamed-elkiky](https://www.linkedin.com/in/mohamed-elkiky-3a57042b6/)
- Email: [Moh.elkiky@gmail.com](mailto:Moh.elkiky@gmail.com)
