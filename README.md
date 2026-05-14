# Next.js Password Manager

A secure, modern, and feature-rich password manager built with Next.js 14 (App Router), Prisma, and Tailwind CSS. It allows users to securely store their passwords, generate strong new passwords, analyze the strength of existing passwords, and categorize them for easy access.

## 🚀 Features

- **Authentication:** Secure user authentication using NextAuth.js.
- **Dashboard:** A centralized place to manage all your saved passwords.
- **Password Categorization:** Group your passwords into categories (e.g., Social, Work, Finance).
- **Password Generator:** Generate strong, random passwords with customizable options.
- **Password Analyzer:** Check the strength of your passwords before using them.
- **Encryption:** Passwords are securely encrypted using `cryptr` and `bcrypt` before being stored in the database.
- **Responsive Design:** Beautiful, responsive UI built with Tailwind CSS and shadcn/ui.
- **Dark Mode:** Built-in theme switcher for light and dark modes.

## 💻 Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (built on [Radix UI](https://www.radix-ui.com/))
- **Database:** [PostgreSQL](https://www.postgresql.org/)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Authentication:** [NextAuth.js](https://next-auth.js.org/)
- **Form Validation:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **State Management/Data Fetching:** [React Query](https://tanstack.com/query/latest)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) & [tw-animate-css](https://github.com/morteza-fsh/tw-animate-css)

## 📁 Project Structure

- `app/`: Next.js App Router containing pages, layouts, and API routes.
  - `(authentication)`: Login and registration pages.
  - `(main)`: The core dashboard, password list, generator, and analyzer.
  - `api/`: Next.js API endpoints for backend logic.
- `components/`: Reusable React components (UI elements, forms, layouts).
- `prisma/`: Prisma schema and database seeding script.
- `lib/` & `types/`: Utility functions and TypeScript definitions.
- `actions/`: Next.js server actions.

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18+)
- npm or pnpm
- A PostgreSQL database instance

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd password-manager
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory and add the required variables. You will need:
   - `DATABASE_URL`: Your PostgreSQL connection string.
   - `DIRECT_URL`: For direct connections if using a connection pooler (like Supabase).
   - `NEXTAUTH_SECRET`: A secret string for NextAuth.
   - `NEXTAUTH_URL`: The base URL of your application (e.g., `http://localhost:3000`).
   - Any OAuth provider secrets if configured (e.g., Google, GitHub).
   - `CRYPTR_SECRET`: A secure key used for encrypting and decrypting the stored passwords.

4. **Initialize the database:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Seed the database (Optional but recommended):**
   This will populate the database with default password categories.
   ```bash
   npm run seed
   ```

6. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🔒 Security Note

This application is intended for educational purposes and personal use. While it implements encryption and standard security practices, ensure you thoroughly review the code and deploy it in a secure environment if you plan to use it for sensitive data.

## 📜 License

[MIT License](LICENSE)
