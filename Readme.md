# Mini DevOps Project

A simple Node.js + Express app containerized with Docker.

## Run locally
```bash
npm install
npm start




🛠 Mini DevOps Project – Troubleshooting Runbook
Project: mini-devops-project

Tech Stack: Node.js + Express, Docker, Docker Compose
Environment: Local / Windows 10, Docker Desktop

Runbook Template for Each Issue
Field	Example / Explanation
Issue Title / Symptom	e.g., “API not responding on localhost:3000”
Observed Behavior	“Browser/curl returns connection refused; docker logs show server running on port 4000”
Immediate Checks	- docker ps to check container status
- docker-compose logs app --tail=50
- Check .env and mapped ports in docker-compose.yml
Root Cause	“Environment variable PORT set to 4000, but docker-compose maps host 3000 → container 3000”
Troubleshooting Steps	1. Exec into container: docker-compose exec app sh
2. Check echo $PORT → 4000
3. Check Docker port mapping: docker ps
Fix / Resolution	- Option 1: Change .env back to PORT=3000
- Option 2: Update docker-compose.yml to map 4000:4000
- Restart container: docker-compose up --build
Prevention / Best Practices	- Keep .env in version control (or use .env.example)
- Add health checks in Docker Compose
- Document port mappings clearly
Owner / Notes	“Saranya – tested locally on Windows 10 / Docker Desktop”
Sample Runbook Entries
1️⃣ Port / Env Variable Misconfiguration

Symptom: API does not respond on localhost:3000

Root Cause: .env set to PORT=4000 but docker maps 3000 → 3000

Fix: Update port mapping in docker-compose.yml or revert .env to 3000

Prevention: Always check host:container port mapping before starting containers

2️⃣ Missing Dependency (express)

Symptom: Container crashes on startup

Observed Behavior: Error: Cannot find module 'express'

Root Cause: express removed from package.json or not installed

Fix: npm install express inside app folder, rebuild container

Prevention: Always run npm install and check package-lock.json; add CI lint step

3️⃣ Syntax Error / App Crash

Symptom: Container restarts repeatedly (CrashLoopBackOff)

Observed Behavior: Logs show SyntaxError: Unexpected token

Fix: Correct the syntax error in src/index.js or routes.js

Prevention: Run npm run dev locally, add unit tests, add CI pre-build lint check

4️⃣ Network / Connectivity Issue

Symptom: API cannot connect to DB (if you later add DB)

Observed Behavior: ECONNREFUSED in logs

Root Cause: Wrong service name, missing network connection, or DB container not running

Fix: Check container network (docker network ls), correct service name, restart DB container

Prevention: Use Docker Compose depends_on with health checks