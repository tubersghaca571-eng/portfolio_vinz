# Portfolio - Fullstack Developer Website

A professional, modern fullstack portfolio website built with Next.js, Express, PostgreSQL, and TypeScript.

## 🚀 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **React Hook Form + Zod** - Form handling & validation

### Backend
- **Express.js** - Fast, minimalist web framework
- **TypeScript** - Type-safe development
- **Prisma ORM** - Type-safe database access
- **PostgreSQL** - Relational database
- **JWT** - Authentication
- **Nodemailer/Resend** - Email sending

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## ✨ Features

- 🎨 **Modern Design** - Clean, professional UI with dark/light mode
- 📱 **Fully Responsive** - Works on all device sizes
- ⚡ **Smooth Animations** - Framer Motion powered transitions
- 🔍 **Project Showcase** - Filterable project gallery with categories
- 📝 **Blog System** - MDX-supported blog with tags and pagination
- 📬 **Contact Form** - Working contact form with email notifications
- 🔐 **Admin Dashboard** - Secure content management (projects, posts, messages, users)
- 🌙 **Dark Mode** - System preference detection with manual toggle
- ♿ **Accessible** - Semantic HTML, ARIA labels, keyboard navigation

## 📦 Project Structure

```
portfolio/
├── frontend/          # Next.js application
│   ├── src/
│   │   ├── app/       # App Router pages
│   │   ├── components/ # React components
│   │   ├── context/   # React contexts (Theme, Auth)
│   │   ├── hooks/     # Custom hooks
│   │   ├── lib/       # Utilities (API client)
│   │   └── styles/    # Global styles
│   └── ...
├── backend/           # Express.js API
│   ├── src/
│   │   ├── routes/    # API routes
│   │   ├── middleware/ # Express middleware
│   │   ├── services/  # Business logic
│   │   └── utils/     # Utilities
│   └── ...
├── shared/            # Shared code (Prisma, types, validation)
│   ├── prisma/        # Database schema
│   └── src/           # Shared types & utilities
└── docker-compose.yml # Docker orchestration
```

## 🛠 Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL 16+
- Docker (optional)

### Local Development

1. **Clone and install dependencies**
```bash
cd portfolio
npm install
```

2. **Set up environment variables**
```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your database URL and secrets

# Frontend
cp frontend/.env.example frontend/.env.local
```

3. **Set up database**
```bash
npm run db:generate
npm run db:push
# Optional: npm run db:studio (opens Prisma Studio)
```

4. **Start development servers**
```bash
npm run dev
```

This starts:
- Frontend: http://localhost:3000
- Backend: http://localhost:4000

### Docker Development

```bash
docker-compose up -d
```

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both frontend & backend |
| `npm run dev:frontend` | Start only frontend |
| `npm run dev:backend` | Start only backend |
| `npm run build` | Build all packages |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:migrate` | Run migrations |
| `npm run lint` | Lint all packages |

## 🔐 Admin Access

1. Register a new account at `/contact` or via API
2. Update user role to ADMIN in database:
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'your@email.com';
```
3. Access admin dashboard at `/admin`

## 🌐 Deployment

### Docker Production
```bash
# Build images
docker-compose -f docker-compose.yml build

# Run in production
docker-compose -f docker-compose.yml up -d
```

### Manual Deployment

1. Build packages: `npm run build`
2. Run database migrations: `npm run db:migrate`
3. Start backend: `npm run start --workspace=backend`
4. Start frontend: `npm run start --workspace=frontend`

## 📄 License

MIT License - feel free to use this for your own portfolio!