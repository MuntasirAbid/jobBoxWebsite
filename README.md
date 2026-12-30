# JobBox

A job board where employers post openings and candidates apply and ask
questions about them.

React, Redux Toolkit (RTK Query), React Router, Tailwind CSS.
API: [jobBoxWebsite-server](https://github.com/MuntasirAbid/jobBoxWebsite-server)

## Features

- Email and password accounts, with a candidate or employer profile
- Employers post jobs and reply to questions on their own listings
- Candidates apply once per job, track applications and ask questions

## Try it

| Role | Email | Password |
| ---- | ----- | -------- |
| Employer | `employer.demo@example.com` | `Demo@12345` |
| Candidate | `candidate.demo@example.com` | `Demo@12345` |

## Screenshots

All 15 pages are in [`docs/screenshots/desktop`](docs/screenshots/desktop) and
[`docs/screenshots/mobile`](docs/screenshots/mobile).

![Home](docs/screenshots/desktop/01-home.png)
![Job details](docs/screenshots/desktop/04-job-details.png)
![Employer dashboard](docs/screenshots/desktop/12-employer-dashboard.png)
![Candidate dashboard](docs/screenshots/desktop/09-candidate-dashboard.png)

## Run it

Start the API first, then:

```bash
npm install
cp .env.example .env.local
npm start
```

The app opens on http://localhost:3000. `npm run build` creates the production build.
