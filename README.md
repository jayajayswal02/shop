# ShopHub - Premium Tech Shop

A comprehensive, responsive e-commerce platform built with Vite and React featuring multiple pages, interactive product catalog, shopping cart, and complete checkout flow.

## ✨ Features

- **Multi-Page Application**: 8+ pages with React Router
- **Responsive Design**: Fully responsive layout for mobile, tablet, and desktop
- **Modern UI**: Beautiful gradient design with smooth animations
- **Product Catalog**: Browse products with ratings, reviews, and pricing
- **Product Details**: Individual product pages with specifications and benefits
- **Shopping Cart**: Add/remove items, adjust quantities, view order summary
- **Checkout**: Complete checkout with shipping and payment form
- **User Profile**: Manage account, view orders, wishlist, and settings
- **Contact & Support**: Contact form, FAQ, and company information
- **Navigation**: Sticky header with mobile-friendly menu
- **Footer**: Links, newsletter subscription, and social media

## 🚀 Getting Started

This project is running on **http://localhost:5173/**

### Available Scripts

- `npm run dev` - Start development server (already running)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Router**: React Router DOM v6
- **Build Tool**: Vite 6
- **Styling**: TailwindCSS 3
- **Icons**: Lucide React
- **Package Manager**: npm

## 📂 Project Structure

```
src/
├── components/
│   ├── Header.jsx      - Navigation header with cart
│   ├── Hero.jsx        - Hero banner section
│   ├── Products.jsx    - Product grid display
│   ├── Cart.jsx        - Shopping cart page
│   └── Footer.jsx      - Footer with links
├── App.jsx             - Main app component
├── main.jsx            - Entry point
├── index.css           - Global styles
└── App.css             - App specific styles
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to modify the primary (indigo) and secondary (pink) colors:
```javascript
colors: {
  primary: '#6366f1',
  secondary: '#ec4899',
}
```

### Products
Add or modify products in `src/App.jsx` by updating the `products` array.

### Branding
- Change logo text in `src/components/Header.jsx`
- Update site title in `index.html`
- Modify hero content in `src/components/Hero.jsx`

## 📄 Pages & Routes

| Page | Route | Description |
|------|-------|-------------|
| Home/Shop | `/` | Main page with hero and featured products |
| Product Details | `/product/:id` | Individual product page with full details |
| About | `/about` | Company information and team |
| Contact | `/contact` | Contact form and support information |
| FAQ | `/faq` | Frequently asked questions |
| Checkout | `/checkout` | Order checkout with shipping & payment |
| Order Confirmation | `/order-confirmation` | Post-purchase confirmation page |
| User Profile | `/profile` | User account management, orders, wishlist |

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx           - Navigation with routing
│   ├── Hero.jsx             - Hero banner
│   ├── Products.jsx         - Product grid
│   ├── Cart.jsx             - Shopping cart view
│   └── Footer.jsx           - Footer with links
├── pages/
│   ├── Home.jsx             - Home page
│   ├── ProductDetails.jsx   - Product detail page
│   ├── About.jsx            - About page
│   ├── Contact.jsx          - Contact page
│   ├── FAQ.jsx              - FAQ page
│   ├── Checkout.jsx         - Checkout page
│   ├── OrderConfirmation.jsx - Confirmation page
│   └── Profile.jsx          - User profile page
├── App.jsx                  - Main app with routing
├── main.jsx                 - Entry point
└── index.css                - Global styles
```

## 🔄 Next Steps

1. **Database Integration**: Connect to a backend API for real product data and persistence
2. **Authentication**: Implement user login/signup with JWT or OAuth
3. **Payment Gateway**: Integrate Stripe, PayPal, or other payment processors
4. **Search & Filtering**: Complete the search bar and add category/price filtering
5. **Reviews System**: Allow users to leave product reviews and ratings
6. **Wishlist Persistence**: Save wishlist to backend database
7. **Admin Panel**: Create admin dashboard for product management
8. **Email Notifications**: Send confirmation and shipping emails
9. **Analytics**: Track user behavior and sales metrics
10. **Performance Optimization**: Add lazy loading and code splitting

## � Building for Production

```bash
npm run build
npm run preview
```

The production build will be optimized and ready for deployment.

## 🌐 Deployment

This site can be easily deployed to:
- **Vercel** - `vercel deploy`
- **Netlify** - Drag and drop the `dist` folder
- **GitHub Pages** - Follow GitHub Pages deployment guide
- **Azure** - Deploy to Azure Static Web Apps
- **AWS** - Deploy to S3 + CloudFront

## 📝 License

Open source - feel free to modify and use!
