# CampusHub – Campus Event Management System

A React JS frontend capstone project for the Frontend Development Lab assignment.

## Features
- Home page and student dashboard
- Browse events with search and category filter
- Event details and student event registration
- My Registrations with cancellation
- Admin dashboard with create, edit and delete event features
- React Router navigation
- React lazy loading with `React.lazy()` and `Suspense`
- React Hooks (`useState`, `useEffect`, `useMemo`, `useContext`)
- Local Storage persistence
- Responsive layout for desktop and mobile

## Requirements
Install Node.js (LTS) and VS Code.

## Run locally
1. Extract the ZIP.
2. Open the `campus-event-management` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed in the terminal (usually http://localhost:5173).

## Demo usage
- The app starts in Student view. Use the selector at the top-right to switch between Student view and Admin view.
- Student: browse an event, open details, register, then open My Registrations.
- Admin: switch to Admin view, open Manage events, add/edit/delete events.
- Data is stored in browser Local Storage. To reset demo data, open browser developer tools > Application > Local Storage and clear the keys beginning with `campus_`.

## Deployment
### GitHub
Create a new GitHub repository, then in the project terminal run:

```bash
git init
git add .
git commit -m "CampusHub capstone project"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

### Vercel
1. Push the project to GitHub.
2. Sign in to Vercel and choose Add New > Project.
3. Import the GitHub repository.
4. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
5. Click Deploy.

## Important notes for presentation
- This is a frontend demonstration. The Student/Admin selector is a demo role switch, not secure authentication.
- Local Storage is browser-specific; data does not sync between different devices.
- Sample event dates are demonstration data and can be edited in Admin view.
