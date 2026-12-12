# User Directory

A responsive user directory built with HTML, CSS and vanilla JavaScript. Users can search by name, email or role, filter by department, and sort the results.

## Features

- Search users by name, email, or role.
- Filter users by department.
- Sort users by name (A–Z / Z–A) or department.
- Responsive layout for desktop and mobile.
- Four automated tests using Node.js built-in `node:test`.
- ESLint and Prettier checks.
- GitHub Actions CI and GitHub Pages deployment.

## Run locally

Requirements: Node.js 22 or newer and npm.

```bash
npm install
npm run format
npm run lint
npm test
```

Open `index.html` in a browser. No backend server is required.

## Project structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/user-story.yml
│   └── workflows/ci.yml
├── js/
│   ├── app.js
│   ├── filter.js
│   └── users.js
├── tests/
│   └── filter.test.js
├── index.html
├── styles.css
├── package.json
└── README.md
```

## User stories

Create these as three separate GitHub Issues.

### Issue 1 — Search for users

**User story:** As a directory user, I want to search by a person's name, email, or role so that I can find the right person quickly.

**Acceptance criteria:**

- [ ] When I enter a name, matching users are displayed.
- [ ] Search is case-insensitive.
- [ ] Search matches email addresses and job roles as well as names.
- [ ] A helpful empty-state message appears when there are no matches.

### Issue 2 — Filter by department

**User story:** As a directory user, I want to filter users by department so that I can view only the people from a selected team.

**Acceptance criteria:**

- [ ] The department dropdown includes all available departments.
- [ ] Selecting a department displays only users in that department.
- [ ] Selecting “All departments” displays users from every department.
- [ ] Search and department filtering work together.

### Issue 3 — Sort the directory

**User story:** As a directory user, I want to sort users by name or department so that I can browse the directory in an organized order.

**Acceptance criteria:**

- [ ] Users can be sorted by name A–Z.
- [ ] Users can be sorted by name Z–A.
- [ ] Users can be sorted by department.
- [ ] Sorting does not change the original users array.

## Branch and pull request workflow

The sorting feature is implemented in `js/filter.js`. To demonstrate the required branch and pull request workflow:

```bash
git switch -c feature/user-sorting
git add js/filter.js js/app.js index.html tests/filter.test.js
git commit -m "feat: add user sorting"
git push -u origin feature/user-sorting
```

Then open GitHub → Pull requests → New pull request. Select `feature/user-sorting` as the source and `main` as the target, review the changes, and merge the pull request.

## GitHub Actions

The workflow in `.github/workflows/ci.yml` runs ESLint, tests, and Prettier checks for pushes and pull requests to `main`. After a successful push to `main`, it deploys the static site to GitHub Pages.

To enable deployment:

1. Push the project to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main` and wait for the workflow to finish.
5. Copy the published URL into the Live Demo section below.

## Live demo

Add your deployed GitHub Pages URL here:

`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

## Reflection

**Which SDLC phase was the hardest for you, and why?**

The testing phase was the hardest for me because I had to think about different situations, not only whether the application worked in a normal case. I needed to test searching, filtering, and their combination, and make sure that sorting did not modify the original data. Writing separate tests helped me find problems earlier and made the project more reliable.
