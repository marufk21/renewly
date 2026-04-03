# Renewly

Modern subscription management app built with React Native and Expo. Renewly helps users track recurring expenses, monitor renewals, and manage subscriptions from one clean mobile experience.

## Features

- Authentication with Clerk (`sign-in`, `sign-up`, email verification)
- Subscription tracking with active/inactive states
- Upcoming renewal visibility on dashboard flows
- Insights and settings tabs for account-level management
- PostHog analytics integration for product events
- Zustand-based local state management

## Tech Stack

- **Framework:** React Native `0.81` + Expo SDK `54`
- **Routing:** Expo Router
- **Language:** TypeScript
- **Styling:** NativeWind + Tailwind CSS
- **Auth:** Clerk (`@clerk/expo`)
- **Analytics:** PostHog (`posthog-react-native`)
- **State:** Zustand

## Prerequisites

- Node.js (LTS recommended)
- npm
- Expo Go (optional for physical device testing)

## Getting Started

### 1) Clone the repository

```bash
git clone https://github.com/your-username/renewly.git
cd renewly
```

### 2) Install dependencies

```bash
npm install
```

### 3) Configure environment variables

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=
POSTHOG_PROJECT_TOKEN=
POSTHOG_HOST=https://us.i.posthog.com
```

### 4) Run the app

```bash
npm run start
```

Platform shortcuts:

```bash
npm run android
npm run ios
npm run web
```

## Available Scripts

- `npm run start` - Start Expo dev server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run on web target
- `npm run lint` - Run Expo lint checks
- `npm run reset-project` - Run local reset script

## Upcoming Tasks

- [ ] Add push notifications for upcoming renewals
- [ ] Add recurring billing calendar view
- [ ] Add monthly spend analytics and trends chart
- [ ] Add subscription categories and filters
- [ ] Add currency and locale preferences
- [ ] Improve onboarding with guided setup flow
- [ ] Add test coverage for core subscription flows
- [ ] Prepare production build and release checklist

## Project Structure

```text
renewly/
├── app/
│   ├── (auth)/
│   │   ├── _layout.tsx
│   │   ├── sign-in.tsx
│   │   └── sign-up.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── insights.tsx
│   │   ├── settings.tsx
│   │   └── subscriptions.tsx
│   ├── subscriptions/
│   │   └── [id].tsx
│   ├── _layout.tsx
│   └── onboarding.tsx
├── components/
├── constants/
├── lib/
├── src/
├── assets/
├── app.json
├── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a pull request

## License

MIT

---

README style inspiration: [SnackStack](https://github.com/marufk21/snackstack)
