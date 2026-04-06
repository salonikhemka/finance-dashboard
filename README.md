# Finance Dashboard

A clean, modern, and minimal finance dashboard built with React, TypeScript, and Tailwind CSS. The dashboard provides an intuitive interface for viewing financial overviews, managing transactions, and analyzing spending insights. 

## Features

- **Dashboard Overview:** Visualize your cash flow with Recharts. See total balances, incomes, expenses, and track your top 5 spending categories on a dynamic donut chart.
- **Transaction Management:** Search, sort, and filter your transactions seamlessly. Includes a mocked Admin/Viewer role switcher to restrict actions to authorized users.
- **Insights Engine:** Automatically computes insights such as weekly/monthly spending comparisons and highlights your highest spending habits.
- **State Persistence:** Uses Zustand and LocalStorage to automatically persist preferences (like Dark Mode) and transactions across reloads.
- **Responsive & Dark Mode:** Fully responsive layout with mobile drawer toggles and a pristine Dark Mode aesthetic.

## Tech Stack

- [Vite](https://vitejs.dev/) - Blazing fast frontend build tool 
- [React 19](https://react.dev/) - Component-based UI library
- [TypeScript](https://www.typescriptlang.org/) - Typed subset of JS
- [Tailwind CSS 3](https://tailwindcss.com/) - Utility-first CSS framework
- [Zustand](https://github.com/pmndrs/zustand) - Bear necessities for state management
- [Recharts](https://recharts.org/) - Composable charting library
- [Lucide React](https://lucide.dev/icons/) - Beautiful and consistent icons

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd finance-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Design Notes
Designed strictly with UI/UX accessibility in mind. Components are reusable, utilizing generic `Button` and `Card` systems merged cleanly via `tailwind-merge` and `clsx`.
