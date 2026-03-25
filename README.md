# 🏡 Staycation - Premium Room Booking Platform

<div align="center">

![Staycation Logo](https://via.placeholder.com/300x100/4461F2/FFFFFF?text=Staycation)

**Homes as unique as you** ✨

[![React](https://img.shields.io/badge/React-18.0+-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0+-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

</div>

---

## 🌟 Overview

**Staycation** is a modern, full-featured room booking platform that connects travelers with unique accommodations. Built with React 18, TypeScript, and a focus on exceptional user experience, it offers everything from seamless room discovery to secure booking management.

### 🎯 Mission

To revolutionize the way people discover and book accommodations by providing a platform that's as beautiful as it is functional.

---

## ✨ Key Features

### 🔐 **Authentication & Security**

- **Secure Login/Register** with JWT authentication
- **Password Reset** functionality with email verification
- **Protected Routes** with automatic token validation
- **Session Management** across browser tabs

### 🏠 **Room Management**

- **Advanced Search & Filtering** by price, capacity, location, and amenities
- **Interactive Room Gallery** with high-quality images
- **Real-time Availability** checking
- **Detailed Room Information** with amenities and descriptions
- **Smart Pricing** with discount badges and promotional offers

### 💝 **Favorites System**

- **One-click Favorites** with heart icons across all pages
- **Dedicated Favorites Page** with bulk management
- **Real-time Sync** across all components
- **Elegant Selection Interface** for bulk operations

### 📅 **Booking System**

- **Intuitive Booking Flow** with date selection and pricing
- **Comprehensive Booking Details** with timeline and status tracking
- **My Bookings Dashboard** with filterable booking history
- **Status Management** (Pending, Confirmed, Cancelled)
- **Price Breakdown** with taxes and fees

### 🎨 **User Experience**

- **Fully Responsive Design** optimized for all devices (xs, sm, md, lg, xl)
- **Mobile-First Approach** with progressive enhancement
- **Touch-Friendly Interface** with optimized tap targets
- **Modern UI Components** with smooth animations and transitions
- **Comprehensive Loading States** and error handling throughout
- **Toast Notifications** for real-time user feedback
- **Adaptive Layouts** that reflow based on screen size
- **Hamburger Menu** for mobile navigation
- **Dark/Light Mode** support (coming soon)

### 👑 **Admin Features**

- **Comprehensive Admin Dashboard** with analytics
- **Room Management** (CRUD operations)
- **User Management** with role-based access
- **Booking Analytics** with charts and insights
- **Content Management** for ads and promotions

---

## 🛠️ Tech Stack

### **Frontend**

- ⚛️ **React 18** - Latest React with concurrent features
- 🔷 **TypeScript** - Type-safe JavaScript development
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🎭 **Headless UI** - Unstyled, accessible UI components
- 🔄 **TanStack Query v5** - Powerful data synchronization
- 🗂️ **Zustand** - Lightweight state management
- 🚦 **React Router v6** - Declarative routing
- 📱 **Lucide React** - Beautiful icons
- 🎯 **React Hook Form** - Performant forms with validation

### **Development Tools**

- ⚡ **Vite** - Next generation frontend tooling
- 📦 **npm** - Package management
- 🎨 **Prettier** - Code formatting
- 🔍 **ESLint** - Code linting and quality
- 🔧 **PostCSS** - CSS transformations

### **Backend Integration**

- 🌐 **REST APIs** with Axios
- 🔐 **JWT Authentication**
- 📡 **Real-time Updates** via query invalidation
- 🔄 **Optimistic Updates** for better UX

---

## 🚀 Quick Start

### Prerequisites

- 📋 **Node.js** v18+ and **npm** v8+
- 🔧 **Git** for version control

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/staycation-booking.git
   cd staycation-booking
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Configure your environment variables:

   ```env
   VITE_API_BASE_URL=http://localhost:3001
   VITE_PORTAL_URL=/api/v1
   VITE_APP_NAME=Staycation
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:5173
   ```

### 🏗️ Build for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview

# Lint the codebase
npm run lint

# Format code with Prettier
npm run format
```

### 🚀 Deployment

#### **Netlify Deployment**

This project is optimized for deployment on Netlify with full SPA routing support.

**Prerequisites:**
- Netlify account
- GitHub repository connected to Netlify

**Deployment Steps:**

1. **Automatic Deployment** (Recommended)
   ```bash
   # Push your code to GitHub
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Manual Deployment**
   ```bash
   # Build the project
   npm run build

   # Deploy dist folder to Netlify
   # Upload the dist/ folder via Netlify UI
   ```

**SPA Routing Configuration:**

The project includes a `public/_redirects` file that ensures React Router works correctly on Netlify:

```
/*    /index.html   200
```

This configuration:
- ✅ Handles client-side routing for all routes
- ✅ Prevents 404 errors on direct URL access
- ✅ Maintains proper SEO and navigation
- ✅ Works with all authentication and protected routes

**Build Settings (Netlify):**
- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- **Node Version:** `18` (recommended)

#### **Other Deployment Options**

<details>
<summary>🔧 Vercel Deployment</summary>

Vercel automatically handles SPA routing, no additional configuration needed.

```bash
npm install -g vercel
vercel --prod
```

</details>

<details>
<summary>🐳 Docker Deployment</summary>

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

</details>

---

## 📁 Project Structure

```
staycation-booking/
├── 📁 public/                    # Static assets
│   └── 📄 _redirects             # Netlify SPA routing configuration
├── 📁 src/
│   ├── 📁 app/                   # App-wide configuration
│   │   ├── 📁 routes/            # Route definitions
│   │   └── 📄 App.tsx            # Main app component
│   ├── 📁 components/            # Reusable UI components
│   │   ├── 📁 ui/                # Base UI components
│   │   └── 📁 layout/            # Layout components
│   ├── 📁 features/              # Feature-based modules
│   │   ├── 📁 auth/              # Authentication system
│   │   ├── 📁 booking/           # Booking management
│   │   ├── 📁 bookings/          # Booking components
│   │   ├── 📁 favorites/         # Favorites system
│   │   ├── 📁 rooms/             # Room management
│   │   └── 📁 admin/             # Admin dashboard
│   ├── 📁 hooks/                 # Custom React hooks
│   ├── 📁 lib/                   # Utilities and configurations
│   │   ├── 📁 api/               # API client setup
│   │   ├── 📁 utils/             # Helper functions
│   │   └── 📁 constants/         # App constants
│   ├── 📁 types/                 # TypeScript type definitions
│   └── 📄 main.tsx              # Application entry point
├── 📄 package.json              # Dependencies and scripts
├── 📄 tailwind.config.js        # Tailwind CSS configuration
├── 📄 tsconfig.json            # TypeScript configuration
└── 📄 vite.config.ts           # Vite configuration
```

---

## 🎨 Design System

### **Colors**

- 🔵 **Primary Blue**: `#4461F2` - Buttons, links, branding
- 🟢 **Success Green**: `#1ABC9C` - Confirmations, success states
- 🔴 **Error Red**: `#FF385C` - Errors, deletions, warnings
- ⚫ **Text Dark**: `#1A1A1A` - Primary text
- 🔘 **Text Gray**: `#B0B0B0` - Secondary text
- 🟫 **Background Light**: `#FAFBFC` - Page backgrounds
- 🟣 **Admin Sidebar**: `#3A4FE5` - Admin interface accent

### **Responsive Breakpoints**

Built with mobile-first approach using Tailwind CSS breakpoints:

- 📱 **xs**: `< 640px` - Mobile devices
- 📱 **sm**: `≥ 640px` - Large phones / small tablets
- 💻 **md**: `≥ 768px` - Tablets
- 🖥️ **lg**: `≥ 1024px` - Small laptops
- 🖥️ **xl**: `≥ 1280px` - Large screens

### **Typography**

- **Headings**: Bold, large scale for hierarchy
- **Body Text**: Regular weight, optimal readability
- **Interactive Elements**: Medium weight for emphasis
- **Responsive Sizing**: Scales appropriately across breakpoints

### **Components**

- **Cards**: Subtle shadows, rounded corners, responsive padding
- **Buttons**: Consistent sizing, hover states, touch-friendly targets
- **Forms**: Clean inputs with validation states, adaptive layouts
- **Navigation**: Responsive menu with mobile hamburger
- **Admin Interface**: Collapsible sidebar with desktop/mobile variants

---

## 🔌 API Integration

### **Authentication Endpoints**

```typescript
POST /api/v1/auth/login          # User login
POST /api/v1/auth/register       # User registration
POST /api/v1/auth/forgot-password # Password reset request
POST /api/v1/auth/reset-password  # Password reset confirmation
GET  /api/v1/users/me            # Get current user
```

### **Rooms Endpoints**

```typescript
GET    /api/v1/rooms             # Get all rooms with filters
GET    /api/v1/rooms/:id         # Get room details
POST   /api/v1/rooms             # Create room (Admin)
PUT    /api/v1/rooms/:id         # Update room (Admin)
DELETE /api/v1/rooms/:id         # Delete room (Admin)
```

### **Booking Endpoints**

```typescript
GET    /api/v1/booking/my        # Get user's bookings
GET    /api/v1/booking/:id       # Get booking details
POST   /api/v1/booking           # Create new booking
POST   /api/v1/booking/:id/pay   # Process payment
```

### **Favorites Endpoints**

```typescript
GET    /api/v1/favorite-rooms    # Get user's favorites
POST   /api/v1/favorite-rooms    # Add to favorites
DELETE /api/v1/favorite-rooms    # Remove from favorites
```

---

## 🎭 Usage Examples

### **Adding Favorites Functionality**

```tsx
import { useFavorites } from "@/hooks/useFavorites";

function RoomCard({ room }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="room-card">
      <button
        onClick={() => toggleFavorite(room._id)}
        className={isFavorite(room._id) ? "text-red-500" : "text-gray-400"}
      >
        <Heart className="w-5 h-5" />
      </button>
    </div>
  );
}
```

### **Protected Route Implementation**

```tsx
import { useAuthenticatedQuery } from "@/hooks/useAuthenticatedQuery";

function BookingsPage() {
  const { data, isLoading } = useAuthenticatedQuery({
    queryKey: ["my-bookings"],
    queryFn: () => bookingsApi.getMyBookings(),
  });

  if (isLoading) return <LoadingSpinner />;

  return <BookingsList bookings={data?.bookings} />;
}
```

---

## 📱 Screenshots

### 🏠 **Homepage**

_Modern hero section with search functionality_

### 🔍 **Room Search**

_Advanced filtering with real-time results_

### 💝 **Favorites Management**

_Elegant favorites page with bulk operations_

### 📊 **Admin Dashboard**

_Comprehensive analytics and management tools_

---

## 🤝 Contributing

We welcome contributions to make Staycation even better! Here's how you can help:

### **Getting Started**

1. 🍴 **Fork the repository**
2. 🌿 **Create a feature branch** (`git checkout -b feature/AmazingFeature`)
3. 💾 **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
4. 📤 **Push to the branch** (`git push origin feature/AmazingFeature`)
5. 🔄 **Open a Pull Request**

### **Code Style Guidelines**

- ✅ Follow TypeScript best practices
- 🎨 Use Tailwind CSS for styling
- 📝 Write descriptive commit messages
- 🧪 Add tests for new features
- 📖 Update documentation as needed

### **Bug Reports**

If you find a bug, please create an issue with:

- 🐛 **Bug description**
- 🔄 **Steps to reproduce**
- 💻 **Expected vs actual behavior**
- 🌍 **Browser/environment details**

---

## 📋 Roadmap

### ✅ **Recently Completed**

- [x] 📱 **Full Responsive Design** - Mobile-first optimization across all pages
- [x] 🔧 **React Object Rendering Fix** - Fixed JSX object rendering errors
- [x] 🚀 **Netlify Deployment Setup** - SPA routing configuration
- [x] 🧭 **Improved Navigation** - Mobile hamburger menu implementation
- [x] 📊 **Admin Dashboard Mobile** - Collapsible sidebar for mobile
- [x] ❤️ **Favorites System Mobile** - Touch-friendly bulk selection
- [x] 🎨 **UI/UX Enhancements** - Consistent spacing and responsive layouts

### 🚀 **Upcoming Features**

- [ ] 🌙 **Dark Mode** support
- [ ] 🔔 **Real-time Notifications**
- [ ] 💬 **Live Chat** support
- [ ] 📱 **PWA Features** (Progressive Web App)
- [ ] 🌍 **Multi-language** support
- [ ] 💳 **Advanced Payment** options (Stripe integration)
- [ ] ⭐ **Review & Rating** system
- [ ] 📍 **Map Integration**
- [ ] 🎯 **Search Autocomplete**
- [ ] 📧 **Email Templates**

### 🎯 **Performance Goals**

- [ ] ⚡ **<3s page load times**
- [x] 📱 **100% mobile responsiveness**
- [ ] ♿ **Full accessibility compliance**
- [ ] 🔍 **SEO optimization**
- [ ] 🚀 **Core Web Vitals optimization**

---

## 🆘 Support

### **Need Help?**

- 📖 **Documentation**: Check our [Wiki](https://github.com/your-username/staycation/wiki)
- 💬 **Discord**: Join our [community](https://discord.gg/staycation)
- 📧 **Email**: support@staycation.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/your-username/staycation/issues)

### **FAQ**

**Q: How do I reset my development environment?**

```bash
rm -rf node_modules package-lock.json
npm install
```

**Q: Why aren't my environment variables working?**
Make sure your `.env.local` file is in the root directory and variables start with `VITE_`.

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Staycation Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software...
```

---

## 🙏 Acknowledgments

- 💙 **React Team** for the amazing framework
- 🎨 **Tailwind Team** for the beautiful utility classes
- 🔄 **TanStack Team** for powerful data fetching
- 🎭 **Headless UI** for accessible components
- 🌟 **All Contributors** who make this project better

---

<div align="center">

**Made with ❤️ by the Staycation Team**

⭐ **Star us on GitHub** — it helps!

[🌐 Website](https://staycation.com) • [📧 Email](mailto:contact@staycation.com) • [𝕏 Twitter](https://twitter.com/staycation) • [📘 Documentation](https://docs.staycation.com)

</div>
