# E-Commerce Website

A full-featured e-commerce website built with Next.js, Firebase, and TailwindCSS.

## Features

- User Authentication (Sign up, Sign in, Sign out)
- Persistent Login with Firebase
- Protected Routes
- Responsive Design
- Dashboard for Users
- Product Management (Coming Soon)
- Shopping Cart (Coming Soon)
- Order Management (Coming Soon)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Firebase account

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Firebase:
   - Create a new Firebase project
   - Enable Authentication and Firestore
   - Copy your Firebase config to .env.local file

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-storage-bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

## Directory Structure

```
src/
├── app/                    # Next.js pages
│   ├── dashboard/         # Dashboard page
│   ├── login/            # Login page
│   ├── register/        # Register page
│   └── page.tsx         # Home page
├── contexts/             # React contexts
│   └── AuthContext.tsx  # Authentication context
├── lib/                 # Utilities and configurations
│   └── firebase.ts     # Firebase configuration
└── styles/             # Global styles
    └── globals.css    # Global CSS file
```

## Deployment

The easiest way to deploy this app is using Vercel:

1. Push your code to a Git repository
2. Import your project to Vercel
3. Add your environment variables in the Vercel dashboard
4. Deploy!

## License

MIT