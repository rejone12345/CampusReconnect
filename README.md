# Reconnect Frontend

This is the frontend of the Reconnect web application built with React, Vite, Redux Toolkit, and React Router. It provides a social platform experience with public pages, authentication, user profiles, community management, messaging, notifications, and an AI assistant.

## Features

- Public landing page, about, contact, and privacy pages
- User registration, login, password reset, and account recovery
- Personalized dashboard feed and profile management
- Community browsing, creation, and management
- Messaging, notifications, and AI assistant support
- Admin dashboard for user, report, and analytics management

## Prerequisites

Before running the project, make sure you have:

- Node.js 18 or higher
- npm or yarn
- A running backend API at the URL configured for the frontend

## Installation

1. Open the project folder:
   ```bash
   cd e:\STUDY MATERIALS\Reconnect\Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Configuration

The frontend expects a backend API base URL. By default, it uses:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Create a `.env` file in the project root if needed and add your API URL.

## Running the Website

Start the development server:

```bash
npm run dev
```

Then open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## How to Use the Website

### Public Users

- Visit the landing page to explore the platform
- Use the About and Contact pages for general information
- Register for a new account or log in to access the dashboard

### Authenticated Users

After logging in, you can:

- View your feed on the dashboard
- Manage your profile and edit account information
- Browse and join communities
- Open messages and notifications
- Use the AI assistant for support or insights

### Admin Users

Admins can access the admin area to:

- Manage users
- Review reports
- View analytics and platform data

## Build for Production

To build the app for production:

```bash
npm run build
```

The production files will be generated in the `dist` folder.

## Useful Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run preview` - preview the production build locally
- `npm run lint` - run ESLint checks

## Contributors
   - Md. Rejone Ahmed
   - Hamonta Biswas
   - Abhishek Chowdhury Dipta