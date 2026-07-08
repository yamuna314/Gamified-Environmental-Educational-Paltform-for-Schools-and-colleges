# EcoQuest — Installation & VS Code Setup Guide

This guide walks you through running EcoQuest **completely locally** using
VS Code, MySQL, Java 17, Node.js, and Maven.

---

## 1. Prerequisites

Install the following before you begin:

| Tool | Minimum Version | Check with |
|------|------------------|------------|
| Java JDK | 17+ | `java -version` |
| Maven | 3.8+ | `mvn -version` |
| Node.js | 18+ | `node -v` |
| npm | 9+ | `npm -v` |
| MySQL Server | 8.0+ | `mysql --version` |
| VS Code | latest | — |
| Git (optional) | latest | `git --version` |

### Recommended VS Code Extensions
- **Extension Pack for Java** (Microsoft) — Java language support, debugging
- **Spring Boot Extension Pack** (VMware/Pivotal) — Spring Boot dashboard, run/debug
- **ES7+ React/Redux/React-Native snippets** — React snippets
- **Prettier - Code formatter**
- **MySQL** (by Weijan Chen) or **SQLTools** — run SQL scripts from VS Code

To install extensions quickly, open VS Code's Extensions panel (`Ctrl+Shift+X`)
and search for each name above, or run:

```bash
code --install-extension vscjava.vscode-java-pack
code --install-extension vmware.vscode-boot-dev-pack
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension esbenp.prettier-vscode
```

---

## 2. Project Setup

1. Unzip / clone the project so you have this structure at the root:
   ```
   EcoQuest/
   ├── backend/
   ├── frontend/
   ├── database/
   └── docs/
   ```
2. Open the **`EcoQuest`** folder in VS Code: `File > Open Folder...`

---

## 3. Database Setup (MySQL)

1. Start your MySQL server.
2. Create the database and tables:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
3. (Optional) Load demo/sample data — note the Spring Boot backend will also
   auto-seed an admin account, badges, rewards, a demo quiz, and demo challenges
   on first run, so this step is optional if you plan to run the backend anyway:
   ```bash
   mysql -u root -p < database/seed_data.sql
   ```
4. Confirm the database exists:
   ```sql
   SHOW DATABASES LIKE 'ecoquest_db';
   ```

---

## 4. Backend Setup (Spring Boot)

1. Open a terminal in VS Code (`` Ctrl+` ``) and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Configure your DB credentials. Either:
   - Edit `src/main/resources/application.yml` directly (`spring.datasource.username` / `password`), **or**
   - Set environment variables before running (recommended so you don't commit secrets):
     ```bash
     export DB_USERNAME=root
     export DB_PASSWORD=yourpassword
     ```
     (On Windows PowerShell: `$env:DB_USERNAME="root"`, `$env:DB_PASSWORD="yourpassword"`)
3. Run the backend:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
   Or from VS Code: open `EcoQuestApplication.java` and click **Run** above the `main` method
   (requires the Java/Spring Boot extensions).
4. The API starts at **http://localhost:8080**.
5. Verify it's running by opening the interactive API docs:
   **http://localhost:8080/swagger-ui.html**
6. On first run, the `DataSeeder` automatically creates:
   - Admin login: `admin@ecoquest.com` / `Admin@123`
   - 4 achievement badges (Bronze → Platinum)
   - 3 sample rewards
   - 1 demo quiz ("Climate Change Basics")
   - 2 demo eco challenges

---

## 5. Frontend Setup (React)

1. Open a **new terminal** in VS Code and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   By default it points to `http://localhost:8080/api` — change this if your
   backend runs elsewhere.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm start
   ```
5. The app opens automatically at **http://localhost:3000**.

---

## 6. First Login

- Go to **http://localhost:3000**
- Click **Login**
- Use the seeded admin account: `admin@ecoquest.com` / `Admin@123`
- Or click **Register** to create a Teacher or Student account.
  - Teachers can create a class from their dashboard to get a **join code**.
  - Students can enter that join code at registration to be linked to a teacher.

---

## 7. Running Both Servers Together (VS Code Tip)

Open two integrated terminals side-by-side (`Ctrl+Shift+5` to split terminal):
- Terminal 1: `cd backend && mvn spring-boot:run`
- Terminal 2: `cd frontend && npm start`

You can also create a VS Code **compound launch/task** — see `.vscode/tasks.json`
below (optional, create this file yourself if you want one-click startup):

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Run Backend",
      "type": "shell",
      "command": "mvn spring-boot:run",
      "options": { "cwd": "${workspaceFolder}/backend" }
    },
    {
      "label": "Run Frontend",
      "type": "shell",
      "command": "npm start",
      "options": { "cwd": "${workspaceFolder}/frontend" }
    }
  ]
}
```

---

## 8. Building for Production

**Backend** — produces an executable JAR in `backend/target/`:
```bash
cd backend
mvn clean package -DskipTests
java -jar target/ecoquest-backend.jar
```

**Frontend** — produces a static build in `frontend/build/`:
```bash
cd frontend
npm run build
```
Serve the `build/` folder with any static file server (Nginx, Apache, or
`npx serve -s build`), and point `REACT_APP_API_BASE_URL` at your deployed backend.

---

## 9. Troubleshooting

| Problem | Fix |
|---|---|
| `Access denied for user 'root'@'localhost'` | Check `DB_USERNAME`/`DB_PASSWORD` match your MySQL credentials |
| `Unknown database 'ecoquest_db'` | Run `database/schema.sql`, or the app will auto-create it since `createDatabaseIfNotExist=true` is set in the JDBC URL |
| CORS errors in browser console | Ensure frontend runs on `http://localhost:3000` (matches `app.cors.allowed-origins` in `application.yml`) |
| 401 Unauthorized on every request | Token expired or missing — log out and log back in |
| Port 8080 / 3000 already in use | Stop the conflicting process, or change `server.port` (backend) / set `PORT` env var (frontend) |
