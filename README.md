# Portfolio Pro v2.0
**Full Stack Personal Portfolio** — Node.js · Express · MySQL · HTML/CSS/JS

---

## What's Inside

| File | Purpose |
|------|---------|
| `public/index.html` | Full website (Home, About, Skills, Experience, Projects, Contact) |
| `public/style.css`  | Dark theme UI — fully responsive |
| `public/script.js`  | All frontend logic — nav, skill bars, CRUD, contact form |
| `server.js`         | Express server + REST API routes |
| `db.js`             | MySQL connection pool |
| `database.sql`      | Creates DB, 3 tables, inserts 8 projects + 3 experience entries |
| `package.json`      | Node dependencies |

---

## Folder Structure

```
portfolio/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server.js
├── db.js
├── package.json
├── database.sql
└── README.md
```

---

## Setup (Step by Step)

### 1 — Install Node.js and MySQL
- Node.js: https://nodejs.org (LTS version)
- MySQL:   https://dev.mysql.com/downloads/installer/

### 2 — Set up the Database
Open **MySQL Workbench** or the MySQL command line:
```sql
source C:/path/to/portfolio/database.sql
```
Or paste the full `database.sql` content into MySQL Workbench and press Run (⚡).

This creates:
- Database: `portfolio_db`
- Tables: `projects`, `experience`, `messages`
- Sample data: 8 projects, 3 work experiences

### 3 — Set your MySQL password
Open `db.js` and update:
```js
password: 'YOUR_MYSQL_PASSWORD',
```

### 4 — Install dependencies
Open the `portfolio/` folder in VS Code.
Press **Ctrl + `** to open the terminal, then:
```bash
npm install
```

### 5 — Start the server
```bash
npm start
```
For auto-restart during development:
```bash
npm run dev
```

You'll see:
```
✅ MySQL connected successfully!
🚀  Portfolio running at http://localhost:3000
```

### 6 — Open in browser
Go to → **http://localhost:3000**

---

## REST API Reference

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /api/projects | All projects (optional ?category=Full Stack) |
| GET    | /api/projects/:id | Single project |
| POST   | /api/projects | Add project |
| PUT    | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project |

### Experience
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /api/experience | All experience entries |

### Contact
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | /api/contact | Submit contact form (saved to DB) |
| GET    | /api/messages | View all received messages |

---

## Customization

| What | Where |
|------|-------|
| Your name & info | `public/index.html` |
| Profile photo | Replace the `<img src="...">` in hero & about sections |
| Colors | CSS `:root` variables at top of `style.css` |
| Resume file | Place `resume.pdf` in the `public/` folder |
| Add experience | Insert rows into `experience` table in MySQL |

---

## Troubleshooting

| Error | Fix |
|-------|-----|
| `ECONNREFUSED` | MySQL is not running — start it first |
| `ER_ACCESS_DENIED` | Wrong password in `db.js` |
| `Cannot GET /` | Run `npm start` before opening the browser |
| Port in use | Change `PORT = 3000` in `server.js` |
| Skills not animating | Scroll down to the Skills section to trigger animation |
