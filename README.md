# Vite + React + TanStack Query Infinite Scroll

A modern React TypeScript application built with Vite, featuring TanStack Query for data fetching and infinite scroll functionality with mock customer data.

## Features

- ⚡️ Vite for fast development and building
- ⚛️ React 18 with TypeScript
- 🔄 TanStack Query (React Query) for data fetching and caching
- ♾️ Infinite scroll using react-infinite-scroll-component
- 🎨 Modern, responsive UI with CSS
- 📊 Mock customer data generator

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## How It Works

1. **Infinite Scroll**: Uses react-infinite-scroll-component to detect when the user scrolls near the bottom of the page
2. **TanStack Query**: Manages data fetching, caching, and pagination state
3. **Mock Data**: Generates realistic customer data on-the-fly with simulated API delays
4. **Pagination**: Loads 20 customers per page, up to 200 total customers

## Project Structure

```
src/
  ├── api/
  │   └── mockCustomers.ts    # Mock data generator and API simulation
  ├── components/
  │   ├── CustomerList.tsx    # Infinite scroll component
  │   └── CustomerList.css     # Component styles
  ├── App.tsx                  # Main app component
  ├── App.css                  # App styles
  ├── main.tsx                 # Entry point with QueryClient setup
  └── index.css                # Global styles
```

## Technologies Used

- **Vite** - Next generation frontend tooling
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **TanStack Query** - Powerful data synchronization for React
- **react-infinite-scroll-component** - Infinite scroll component for React

