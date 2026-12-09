# 🎓 StudentHub – One platform. Every possibility.

![Status](https://img.shields.io/badge/status-prototype-orange)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

**StudentHub** by **TechNova Innovations** is an ed-tech platform that brings studying, learning, skill-sharing and career growth into one place. It has separate workspaces for **students**, **mentors** and **freshers**, plus an admin area.

> ⚠️ **Prototype.** The front-end runs entirely in the browser with sample data. OTP verification is simulated, payments are not connected, and nothing is saved when the page is refreshed. The SQL file is the database design for the real back-end.

---

## 📑 Table of Contents
- [Features](#-features)
- [User Roles](#-user-roles)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Database Setup (MySQL)](#-database-setup-mysql)
- [Database Schema](#-database-schema)
- [Current Limitations](#-current-limitations)
- [Security Notes](#-security-notes)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## ✨ Features

### Four core modules
| Module | What it offers |
|---|---|
| 📚 **Smart Study Planner** | Study planning with a focus timer (25-minute sessions), notes and AI quiz practice (1-month free trial). |
| 📖 **Free Learning Hub** | Community learning resources such as previous papers and study material. |
| ✦ **Skill Exchange** | Create a profile, find others and learn skills together. |
| 💼 **Resume & Jobs** | ATS resume check, AI mock interviews, skill roadmaps and job / internship listings. |

### Onboarding flow
Splash screen → choose role → mobile and email OTP verification → profile setup (name, gender, birth date, city and role-specific details) → role dashboard.

### Plans
Student plans (online lectures with mentors, notes and quizzes after trial, doubt priority, progress reports) and fresher career plans (unlimited ATS checks, mock interviews, skill coaching, job alerts). Prices shown are demo prices.

### Admin
A separate admin login screen with a dashboard area for platform reports.

### Design
Responsive layout with a collapsible sidebar and a mobile bottom navigation, built around the TechNova brand colours.

---

## 👥 User Roles

| Role | Workspace |
|---|---|
| **Student** | Dashboard, Study planner, Learning hub, Skill exchange, Career guidance, Plans & billing |
| **Mentor** | Dashboard, Teaching studio, Lecture schedule, Resource library, Student doubts, Earnings & verification |
| **Fresher** | Dashboard, ATS resume, AI mock interviews, Skill roadmap, Jobs & internships, Career plans |
| **Admin** | Platform reports, announcements and audit trail (via the admin login) |

---

## 🛠 Tech Stack

- **Front-end:** HTML5, CSS3, vanilla JavaScript (no frameworks, no build step)
- **Database (schema provided):** MySQL 8.0.16+ / MariaDB 10.4+
- **Planned back-end:** REST API (see [Roadmap](#-roadmap))

---

## 📁 Project Structure

```
studenthub/
├── index.html            # Splash, sign-up flow, dashboards, admin login
├── style.css             # Layout, theme, responsive styles
├── script.js             # App logic: roles, navigation, planner, resume check, interviews, jobs
├── database/
│   └── studenthub.sql    # MySQL schema, views and sample data
├── README.md
├── LICENSE
└── .gitignore
```

---

## 🚀 Getting Started

No installation or build step is needed.

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/studenthub.git
cd studenthub

# 2. Open the site
#    Option A: double-click index.html
#    Option B: serve it locally (recommended)
python -m http.server 8000
#    then visit http://localhost:8000
```

### 🌍 Host on GitHub Pages
1. Push the project to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. Your site will be live at `https://<your-username>.github.io/studenthub/`.

---

## 🗄 Database Setup (MySQL)

```bash
mysql -u root -p < database/studenthub.sql
```

You can also import the file in phpMyAdmin or MySQL Workbench. It creates the `studenthub` database (utf8mb4) with all tables, views, the required starting data (plans and an admin account) and a block of **sample data**.

> For production, delete the `SAMPLE DATA` block in the SQL file and **change the demo admin password** (see [Security Notes](#-security-notes)).

Useful queries:

```sql
-- Active paid subscribers
SELECT u.name, s.plan, s.expires_at
FROM subscriptions s JOIN users u ON u.id = s.user_id
WHERE s.status = 'paid' AND s.expires_at > NOW();

-- Mentors waiting for verification
SELECT id, name, email, verified FROM users
WHERE role = 'mentor' AND verified IN ('pending','submitted');

-- Dashboard numbers
SELECT * FROM v_users_by_role;
SELECT * FROM v_revenue_by_plan;
SELECT * FROM v_mentor_earnings;
```

---

## 🧩 Database Schema

| Area | Tables / Views |
|---|---|
| Accounts | `users` (students, mentors, freshers and admins), `otps` |
| Plans & payments | `plans`, `coupons`, `subscriptions` |
| Mentor teaching | `classes`, `bookings`, `resources`, `doubts` |
| Fresher career tools | `jobs`, `applications`, `resume_checks`, `interviews` |
| Admin | `reports`, `announcements`, `audit_log` |
| Reporting views | `v_users_by_role`, `v_revenue_by_plan`, `v_mentor_earnings` |

Seeded plans: 1 Month ₹199, 3 Months ₹499, 6 Months ₹899, 1 Year ₹1599. The mentor earnings view assumes a 15% platform commission.

---

## 🚧 Current Limitations

- Data is held in memory only, so it resets on refresh.
- OTP is simulated: any valid-looking 6-digit code is accepted.
- Payments are not connected; choosing a plan only shows a message.
- The front-end is not yet connected to the MySQL database.

---

## 🔐 Security Notes

- The prototype's admin gate uses a hard-coded demo code in `script.js`. This only protects a demo screen and is **not real security**. Replace it with server-side authentication and role checks before going live.
- The SQL file seeds a demo admin (`admin@technova.in`). **Change its password before deploying** and remove it from public documentation if you reuse the database.
- OTPs should be generated and verified on the server, and only a **hash** of the code stored (the `otps` table is designed for this).
- Integrate a certified payment gateway, verify webhooks on the server and activate subscriptions only after confirmed payment.
- Never commit `.env` files, API keys or real user data to the repository.

---

## 🗺 Roadmap

- [ ] REST API back-end (authentication, users, plans, classes, jobs)
- [ ] Connect the front-end to the MySQL database
- [ ] Real OTP delivery (SMS and email)
- [ ] Payment gateway integration with webhook verification
- [ ] Real ATS resume scoring and AI mock interview feedback
- [ ] Multi-language support
- [ ] Mobile app

---

## 🤝 Contributing

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

Released under the [MIT License](LICENSE).

## 👤 Author

**Your Name** – B.Sc (CA & IT)
Project for **TechNova Innovations**
GitHub: [@your-username](https://github.com/your-username)

---

⭐ If you find this project useful, please give it a star!
