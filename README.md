# Portfolio V5

Hello 👋

Let me introduce myself, I'm **Aknaf Saputra**. On this occasion, I'd like to share the portfolio website project that I've developed. built with React and Supabase, featuring a public-facing site and an admin dashboard.

---

## 🛠️ Tech Stack

This project is built using modern web technologies:

  - **ReactJS** - Frontend framework
  - **Tailwind CSS** - Utility-first CSS framework
  - **Supabase** - Backend for portfolio data, certificates, and comment system
  - **AOS** - Animate On Scroll library
  - **Framer Motion** - Animation library
  - **Lucide** - Icon library
  - **Material UI** - React component library
  - **SweetAlert2** - Beautiful alert dialogs

---

## User Roles

| Role | Access |
|---|---|
| **Visitor (Public)** | View projects, certificates, and comments — leave a comment |
| **Admin** | Login to dashboard — full CRUD on projects & certificates — delete & pin/unpin comments |

---

## Pages & Features

### Public (Visitor)
- **Home** — Hero section, about, skills
- **Projects** — List of published projects with detail modal
- **Certificates** — Certificate gallery
- **Comments** — View all comments, submit a new comment with name and optional profile photo

### Admin (Dashboard)
- **Login Page** — Email & password authentication via Supabase Auth
- **Dashboard** — Overview panel after login
- **Projects** — Create, edit, delete projects; manage image, links, features, tech stack, publish status, and order
- **Certificates** — Upload and delete certificate images
- **Comments** — View all comments; pin/unpin for highlighting; delete inappropriate comments

---

## Build for Production

```bash
npm run build
```

Upload the contents of the `dist/` folder to your hosting provider.

---

## Troubleshooting

- Ensure Node.js is installed and you're in the correct directory.
- Double-check your `.env` values and restart the dev server after changes.
- If RLS is blocking requests, verify the `profiles` row exists for your admin user.
- Clear browser cache if you see stale data.
