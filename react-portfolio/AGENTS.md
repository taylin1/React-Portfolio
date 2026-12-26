## AGENTS.md

## Commands

- Install: npm ci
- Run dev: npm run dev
- Run all tests: npm test
- Run one frontend test: npm test -- TaskForm.test.jsx
- Run one backend test: npm test --prefix server -- tasks.test.js
- Lint: npm run lint
- Build: npm run build

## Testing

- Frontend: Jest + React Testing Library, files in `client/src/**/__tests__/`
- Backend: Jest + Supertest, files in `server/tests/`
- Name tests `.test.js` or `.test.jsx`
- Mock network calls; never hit a real database in unit tests
- Every new Express endpoint needs at least one success test and one failure test
- Add tests for changed behavior, not for unchanged code

## Definition of done

A task is not complete until:

1. `npm run lint` passes
2. `npm test` passes
3. The feature was manually tried in the browser
4. No secrets or credentials appear in the diff

## Never

- Delete or skip a failing test to make CI pass
- Change a test expectation to match buggy behavior


