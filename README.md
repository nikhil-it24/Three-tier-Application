# Automatic Secure Network Topology Creation — TopologyX
Local-first full-stack application for authorized host discovery, network inventory, documented topology links, review findings and CSV export.

**Stack:** React 18 + Vite, Node.js + Express, MySQL 8+, JWT, bcrypt, Nmap host discovery.

## Start
1. Copy `backend/.env.example` to `backend/.env` and set MySQL credentials plus a JWT secret of 32+ characters.
2. In PowerShell:
   `cd .\backend` → `npm install` → `npm run db:init` → `npm run dev`
3. In a second PowerShell:
   `cd .\frontend` → `Copy-Item .env.example .env` → `npm install` → `npm run dev`
4. Open http://localhost:5173

Initial admin: `admin@topology.local` / `ChangeMe@123`. Change it after first login.

See `documentation/LOCAL_SETUP_AND_EXECUTION_GUIDE.pdf`. This project intentionally does not deploy to AWS/GitHub yet.
