# 🛍️ QuickCom - Modern E-Commerce Platform

<div align="center">

![QuickCom Logo](https://img.shields.io/badge/QuickCom-E--Commerce-blue?style=for-the-badge&logo=shopping-cart)

**A modern, feature-rich e-commerce platform built with React, TypeScript, and TanStack Query**

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-Latest-FF4154?style=flat-square&logo=react-query)](https://tanstack.com/query)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[🚀 Live Demo](https://quick-com-ecommerce-frontend.vercel.app/) • [📖 Documentation](#features) • [🛠️ Installation](#installation) • [🤝 Contributing](#contributing)

</div>

---

## ✨ Features

### 🎨 **Modern UI/UX**
- **Apple-inspired Design** with SF Pro fonts
- **Dark/Light Theme Toggle** with system preference detection
- **Responsive Design** optimized for all devices
- **Premium Typography** and clean aesthetics
- **Smooth Animations** and micro-interactions

### 🛒 **E-Commerce Functionality**
- **Product Catalog** with real-time data from Fake Store API
- **Shopping Cart** with persistent state management
- **Add to Cart** functionality with quantity management
- **Mock Payment System** with multi-step checkout
- **Order Processing** simulation with form validation

### 🔄 **Advanced State Management**
- **TanStack Query** for server state management
- **React Context** for cart and theme state
- **Persistent Storage** with localStorage integration
- **Optimistic Updates** and background refetching
- **Error Handling** with retry mechanisms

### 📱 **Navigation & Routing**
- **React Router v6** with client-side routing
- **Dynamic Product Pages** with detailed views
- **Comprehensive FAQ System** with search functionality
- **Contact Forms** and service pages
- **Why Us** section with value propositions

### 🎯 **Premium Features**
- **Lucide React Icons** throughout the interface
- **Real-time Search** and filtering
- **Cart Drawer** with live item count
- **Category Organization** with visual icons
- **Professional Contact Options** (Email, Phone, Live Chat)

---

## 🛠️ Tech Stack

### **Frontend Framework**
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development with enhanced IDE support
- **Vite** - Lightning-fast build tool and development server

### **State Management**
- **TanStack Query (React Query)** - Powerful server state management
- **React Context API** - Global state for cart and theme
- **useReducer** - Complex state logic for cart operations

### **Styling & UI**
- **CSS3** with custom properties for theming
- **Apple SF Pro Fonts** - Premium typography
- **Lucide React** - Beautiful, consistent icons
- **CSS Grid & Flexbox** - Modern layout techniques

### **Data & APIs**
- **Axios** - HTTP client for API requests
- **Fake Store API** - Product data and e-commerce simulation
- **LocalStorage** - Persistent cart and theme preferences

### **Development Tools**
- **ESLint** - Code linting and formatting
- **React Query DevTools** - Debug server state
- **Hot Module Replacement** - Instant development feedback

---

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v18.0.0 or higher)
- **npm** (v8.0.0 or higher)

### Installation

1. **Clone the repository**
   ```bash
   https://github.com/ankush-diwakar/QuickCom-Ecommerce-frontend.git
   cd quickcom-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```

### Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

---

## 📁 Project Structure

```
quickcom-ecommerce/
├── public/
│   ├── fonts/               # Apple SF Pro font files
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Navigation.tsx   # Main navigation with cart
│   │   ├── ProductCard.tsx  # Product display component
│   │   ├── CartDrawer.tsx   # Shopping cart sidebar
│   │   └── Payment.tsx      # Checkout payment form
│   ├── contexts/
│   │   ├── CartContext.tsx  # Cart state management
│   │   └── ThemeContext.tsx # Dark/light theme toggle
│   ├── pages/
│   │   ├── Home.tsx         # Landing page
│   │   ├── Products.tsx     # Product catalog
│   │   ├── ProductDetail.tsx # Individual product view
│   │   ├── FAQ.tsx          # Frequently asked questions
│   │   ├── Services.tsx     # Service offerings
│   │   ├── Contact.tsx      # Contact information
│   │   └── WhyUs.tsx        # Value propositions
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles and themes
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🎯 Key Features Deep Dive

### 🔄 TanStack Query Integration
- **Caching Strategy**: Intelligent caching with stale-while-revalidate
- **Background Updates**: Automatic refetching when window regains focus
- **Error Handling**: Automatic retries with exponential backoff
- **Loading States**: Comprehensive loading and error state management

### 🛒 Shopping Cart System
- **Persistent State**: Cart survives page refreshes and browser sessions
- **Quantity Management**: Add, remove, and update item quantities
- **Real-time Updates**: Live cart count in navigation
- **Checkout Flow**: Multi-step payment process with validation

### 🎨 Theme System
- **Dynamic Switching**: Instant theme changes without page reload
- **System Preference**: Respects user's OS theme preference
- **CSS Variables**: Efficient theme implementation with custom properties
- **Persistent Choice**: Remembers user's theme preference

### 📱 Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Perfect layouts for tablet screens
- **Desktop Enhanced**: Rich desktop experience with hover effects
- **Touch-Friendly**: Optimized touch targets and interactions

---

## 🚦 Getting Started Guide

### Step 1: Environment Setup
```bash
# Verify Node.js installation
node --version  # Should be v18+ 

# Verify npm installation  
npm --version   # Should be v8+
```

### Step 2: Project Installation
```bash
# Clone and enter project directory
git clone <repository-url>
cd tanstack-query-demo-project

# Install all dependencies
npm install

# Start development server
npm run dev
```

### Step 3: Explore Features
1. **Browse Products**: Navigate to Products page to see TanStack Query in action
2. **Add to Cart**: Click "Add to Cart" on any product
3. **Theme Toggle**: Use the theme switcher in the navigation
4. **FAQ Search**: Try searching in the FAQ section
5. **Checkout Flow**: Complete a mock purchase

### Step 4: Development
```bash
# Run development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

---

## 📚 API Integration

### Fake Store API
The application integrates with the [Fake Store API](https://fakestoreapi.com/) for product data:

- **Products Endpoint**: `https://fakestoreapi.com/products`
- **Categories**: Electronics, Jewelry, Men's Clothing, Women's Clothing
- **Product Details**: Individual product information and images

### TanStack Query Configuration
```typescript
// Query configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 10, // 10 minutes
      retry: 3,
      refetchOnWindowFocus: true,
    },
  },
});
```

---

## 🎨 Customization

### Theme Customization
Modify CSS variables in `src/index.css`:

```css
:root {
  --bg-color: #ffffff;
  --text-color: #000000;
  --primary-color: #4285F4;
  --border-color: #e0e0e0;
  /* Add your custom colors */
}
```

### Font Customization
Replace Apple SF Pro fonts in the `public/fonts/` directory and update CSS references.

### Component Styling
Each component has its own CSS file for easy customization:
- `Home.css` - Landing page styles
- `FAQ.css` - FAQ section styles  
- `Products.css` - Product catalog styles

---

## 🤝 Contributing

We welcome contributions to QuickCom! Here's how you can help:

### Contributing Guidelines
1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Standards
- Follow TypeScript best practices
- Maintain consistent code formatting
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

### Bug Reports
If you find a bug, please create an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Ankush Diwakar**

- 📧 Email: [ankushdiwakar8080@gmail.com](mailto:ankushdiwakar8080@gmail.com)
- 💼 LinkedIn: [Ankush Diwakar](https://www.linkedin.com/in/ankush-diwakar-024181284/)
- 🐙 GitHub: [@ankushdiwakar](https://github.com/ankushdiwakar)

---

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **TanStack** for the powerful Query library
- **Lucide** for beautiful icons
- **Fake Store API** for providing test data
- **Vite** for the lightning-fast build tool

---

## 📊 Project Stats

- **Total Components**: 15+
- **Pages**: 6 main pages
- **State Management**: TanStack Query + Context API
- **Theme Support**: Dark/Light modes
- **Responsive**: Mobile, Tablet, Desktop
- **Icons**: 20+ Lucide React icons
- **Performance**: Optimized with lazy loading and caching

---

<div align="center">

**⭐ If you find this project helpful, please give it a star! ⭐**

Made with ❤️ by [Ankush Diwakar](https://www.linkedin.com/in/ankush-diwakar-024181284/)

</div>
