# Typescript_NestjsBackend_Microservice (Branch: Typescript_4.9)

Complete, runnable NestJS Backend Microservice built strictly with **TypeScript 4.9.5** syntax and compiler rules, deeply integrated with 19 tool-trigger fixtures operating on the actual NestJS application code in `src/`.

## Tech Stack & Compatibility
- **Target Branch**: `Typescript_4.9`
- **Language**: TypeScript `4.9.5` (pinned exact version)
- **Framework**: NestJS `9.4.3` (`@nestjs/core`, `@nestjs/common`)
- **CLI**: `@nestjs/cli` `9.5.0`
- **Architecture**: Monolithic NestJS Microservice + 19 connected tools

## Connected Tool Architecture
Tools in `Tools/` directly analyze, test, scan, mutate, instrument, and parse the actual source code in `src/`:
- **`fast-check`**: Property-based tests for [`src/common/utilities/pricing.util.ts`](src/common/utilities/pricing.util.ts)
- **`stryker-mutator`**: Mutation testing targeting [`src/common/utilities/pricing.util.ts`](src/common/utilities/pricing.util.ts)
- **`vitest`**: Unit test suite for [`src/common/utilities/validation.util.ts`](src/common/utilities/validation.util.ts)
- **`dependency-cruiser`**: Dependency graph analysis of NestJS modules in `src/**/*.ts`
- **`ts-morph`**: AST parser opening root `tsconfig.json` and inspecting NestJS controllers/services/modules in `src/**/*.ts`
- **`sonarjs` & `lizard`**: Complexity analysis of [`src/common/utilities/pricing.util.ts`](src/common/utilities/pricing.util.ts)
- **`cdxgen`, `grype`, `osv-scanner`, `npm-check-updates`, `oss-review-toolkit`, `dependabot`**: Manifest scanners inspecting root `package.json` & `package-lock.json`
- **`pydriller`**: Mines the repository `.git` commit history

## Health Check & Application Execution
- **Health Endpoint**: `GET /health` -> `{ status: "ok", timestamp: "..." }`

## Validation Commands
```bash
# Verify TypeScript 4.9.5 compiler
npx tsc --version

# Run full project typechecking
npm run typecheck

# Build NestJS application bundle
npm run build

# Run NestJS project tests
npm run test:project

# Run connected tool checks
npm run test:tools

# Run full unified validation workflow
npm run validate
```
