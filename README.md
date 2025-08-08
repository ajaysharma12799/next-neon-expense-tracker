# 💰 Next.js Expense Tracker

A modern, full-stack expense tracking application built with Next.js, featuring user authentication, real-time data management, and beautiful analytics.

## ✨ Features

- 🔐 **Secure Authentication** - Powered by Clerk with sign-in/sign-up functionality
- 📊 **Expense Tracking** - Add, edit, and delete income/expense transactions
- 📈 **Analytics Dashboard** - Visual insights into spending patterns
- 🎨 **Modern UI** - Built with Tailwind CSS and shadcn/ui components
- 🗄️ **Database** - PostgreSQL with Neon serverless database
- 🔄 **Real-time Updates** - Instant data synchronization
- 📱 **Responsive Design** - Works perfectly on all devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Authentication**: Clerk
- **Database**: PostgreSQL (Neon), Drizzle ORM
- **Deployment**: Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- A Neon database account
- A Clerk account for authentication

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd next-neon-expense-tracker
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory and add the following variables:

```env
# Database
DATABASE_URL="your-neon-database-url"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your-clerk-publishable-key"
CLERK_SECRET_KEY="your-clerk-secret-key"

# Clerk URLs (adjust based on your domain)
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/dashboard"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/dashboard"
```

### 4. Database Setup

#### Option A: Generate and Run Migrations

```bash
# Generate migration files from schema
npm run db:generate

# Run migrations
npm run db:migrate
```

#### Option B: Push Schema Directly (Development)

```bash
# Push schema changes directly to database
npm run db:push
```

### 5. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── dashboard/          # Protected dashboard routes
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing page
├── components/             # Reusable components
│   ├── dashboard/          # Dashboard-specific components
│   └── ui/                 # shadcn/ui components
├── config/                 # Configuration files
│   └── drizzle.config.ts   # Drizzle ORM configuration
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions and configurations
│   ├── db.ts               # Database connection
│   ├── expense-context.tsx # Global expense state
│   ├── types.ts            # TypeScript type definitions
│   └── utils.ts            # Utility functions
├── schemas/                # Database schemas
│   └── user.ts             # User and transaction schemas
├── middleware.ts           # Clerk authentication middleware
└── package.json           # Project dependencies and scripts
```

## 🗄️ Database Scripts

```bash
# Generate migration files from schema changes
npm run db:generate

# Push schema changes directly to database (good for development)
npm run db:push

# Run pending migrations
npm run db:migrate

# Open Drizzle Studio for database management
npm run db:studio
```

## 🔐 Authentication Setup

### Clerk Configuration

1. Create a Clerk account at [clerk.com](https://clerk.com)
2. Create a new application
3. Copy your publishable and secret keys to `.env.local`
4. Configure the redirect URLs in your Clerk dashboard:
   - Sign-in URL: `/sign-in`
   - Sign-up URL: `/sign-up`
   - After sign-in URL: `/dashboard`
   - After sign-up URL: `/dashboard`

### Protected Routes

All `/dashboard/*` routes are automatically protected by Clerk middleware. Unauthenticated users will be redirected to the sign-in page.

## 🗄️ Database Setup

### Neon Database

1. Create a Neon account at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string to your `.env.local` file
4. Run the database setup commands

### Schema

The application uses two main tables:

- **users**: User information and authentication data
- **transactions**: Income and expense records linked to users

## 🚀 Deployment

### Deploy on Vercel

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to add all environment variables from your `.env.local` file to your production environment.

## 📖 Usage

1. **Landing Page**: Visit the homepage to learn about the application
2. **Sign Up/Sign In**: Use Clerk authentication to create an account
3. **Dashboard**: Track your expenses and income
4. **Add Transactions**: Click "Add Transaction" to record new expenses/income
5. **Analytics**: View spending patterns and insights
6. **Settings**: Manage your account preferences

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org) - The React framework
- [Clerk](https://clerk.com) - Authentication and user management
- [Drizzle ORM](https://orm.drizzle.team) - TypeScript ORM
- [Neon](https://neon.tech) - Serverless PostgreSQL
- [shadcn/ui](https://ui.shadcn.com) - UI component library
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
