# TaskFlow Logic · JavaScript
Run npm test or node tests/runTests.js. Tests report failures until you implement the stubs. No dependencies are required.

- addTask(tasks, title, id) trims the title and adds { id, title, status: 'todo' }. Leave the array unchanged if the title is blank, exceeds 120 characters, or the ID is empty or already in the list.
- filterByStatus(tasks, status) returns all tasks for all, and matching tasks for todo or done.
- completeTask(tasks, id) marks one matching task done. An unknown ID leaves the values unchanged.
- getStats(tasks) returns { total, todo, done }, including zeros on an empty list.

Return new values for changes and leave input arrays and objects untouched. Add one test of your own. Push your branch and confirm the GitHub Actions run passes.

## Automated grading

Run `npm test` or `node tests/runTests.js`. The pull request check runs the same Node test cases. Starter failures are expected until the functions are implemented.

Open a pull request targeting `main` and complete the submission checklist. The Autograde Submission check runs when you open or update the pull request.
