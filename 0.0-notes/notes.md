## NOTES for SkillArena

## Conventional Commits
1. `feat(scope):` when adding a new feature (e.g., `feat(auth): add jwt cookie middleware`)
2. `fix(scope):` when fixing a bug (e.g., `fix(votes): block duplicate submission votes`)
3. `test(scope):` when adding unit, integration, or misuse tests (e.g., `test(votes): verify self-vote rejection`)
4. `chore(scope):` project setup, configuration, or refactoring

## Generate JWT Secret
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
