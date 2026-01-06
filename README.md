# Ultimate Neon Inventory — Frontend (React + Vite)

A premium, neon-themed React frontend for an Inventory Management system. **Frontend-only**; backend API is mocked by default for development.

## 🚀 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool & dev server
- **TailwindCSS** - Styling with custom neon theme
- **Framer Motion** - Animations & transitions
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **Zustand** - State management
- **React Router** - Routing
- **jsPDF** - PDF generation
- **React Dropzone** - File uploads

## ✨ Features

- 🎨 **Neon + Premium SaaS Hybrid Design** - Dark theme with glassmorphism and neon accents
- 📦 **Complete Product Management** - CRUD operations, variants, images, bulk upload
- 🏢 **Warehouse Management** - Multi-warehouse support, rack visualization, transfers
- 🛒 **Purchase Orders** - 3-step wizard, receiving, PDF export
- 👥 **User & Role Management** - Permission matrix, activity logs
- 📊 **Dashboard & Reports** - KPIs, charts, analytics
- 🔐 **Authentication** - Login, register, 2FA, password reset
- 🎭 **Mock API** - Fully functional without backend
- ♿ **Accessible** - Keyboard navigation, ARIA labels
- 📱 **Responsive** - Mobile-first design

## 📁 Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable components
│   ├── common/      # Buttons, Inputs, Cards, Modals, etc.
│   ├── icons/       # SVG icon components
│   └── layout/      # AppShell, Sidebar, Topbar
├── hooks/           # Custom React hooks
├── pages/           # Page components (61 screens)
│   ├── auth/        # Authentication screens
│   ├── dashboard/   # Dashboard screens
│   ├── products/    # Product management
│   ├── warehouses/  # Warehouse management
│   ├── purchases/   # Purchase orders & suppliers
│   ├── admin/       # Admin panel
│   ├── reports/     # Reports
│   ├── settings/    # User settings
│   └── support/     # Help center
├── services/        # API services
│   ├── api.js       # Real API client
│   ├── mockApi.js   # Mock API implementation
│   └── seedData.js  # Mock data generator
├── store/           # Zustand stores
├── utils/           # Helper functions
├── App.jsx          # Main app component
└── main.jsx         # Entry point
```

## 🛠️ Installation

```bash
# 1. Clone or navigate to the project directory
cd "inventory management"

# 2. Install dependencies
npm install

# 3. Copy environment file
cp .env.example .env

# 4. Start development server
npm run dev
```

The app will open at `http://localhost:3000`

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_BASE=http://localhost:8000/api

# Enable mock API (set to 'false' to use real backend)
VITE_USE_MOCK=true
```

## 🎮 Mock Mode

By default, the app runs in **mock mode** with seeded data:

- **10+ Products** across multiple categories
- **3 Warehouses** with rack layouts
- **6 Purchase Orders** in various states
- **5 Users** with different roles
- **Activity logs** and reports

### Mock Credentials

```
Email: admin@inventory.com
Password: password
```

Other test accounts:
- `john@inventory.com` (Manager)
- `sarah@inventory.com` (Staff)
- `mike@inventory.com` (Viewer)

## 🔌 Connecting to Real Backend

1. Set `VITE_USE_MOCK=false` in `.env`
2. Configure `VITE_API_BASE` to your backend URL
3. Ensure your backend implements the API contracts defined in `src/services/api.js`

### API Contracts

All API request/response shapes are documented in `src/services/api.js`. Example:

```javascript
// GET /api/products?q=&category=&low_stock=
// Response: Product[]
// Product shape:
// {
//   id, name, sku, category, description,
//   sell_price, cost_price, quantity, min_stock,
//   images: [{id, file_path, is_primary}],
//   stocks: [{warehouse_id, warehouse_name, qty}]
// }
```

## 📜 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm build

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code
npm run format

# Seed mock data (informational)
npm run mock:seed
```

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.cjs` to customize the neon theme:

```javascript
colors: {
  neon: '#00e6a0',      // Primary neon green
  neon2: '#7c5cff',     // Secondary neon purple
  bg: '#071021',        // Background dark
}
```

### Adding New Pages

1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add menu item in `src/components/layout/Sidebar.jsx`

## 🏗️ Building for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

### Deployment

The app is a static SPA and can be deployed to:
- **Vercel** - `vercel deploy`
- **Netlify** - Drag & drop `dist/` folder
- **GitHub Pages** - Push `dist/` to `gh-pages` branch
- **Any static host** - Upload `dist/` contents

## 🧪 Testing

The project includes basic test setup. To add tests:

1. Install testing dependencies:
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest
```

2. Run tests:
```bash
npm test
```

## 🐛 Troubleshooting

### Port already in use
Change the port in `vite.config.js`:
```javascript
server: {
  port: 3001
}
```

### Mock data not loading
Ensure `VITE_USE_MOCK=true` in `.env` and restart dev server.

### Build errors
Clear cache and reinstall:
```bash
rm -rf node_modules dist
npm install
npm run build
```

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

This is a demonstration project, but contributions are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For issues or questions:
- Check existing issues on GitHub
- Create a new issue with details
- Include screenshots for UI issues

## 🎯 Roadmap

Planned features:
- [ ] Dark/Light theme toggle
- [ ] Export to Excel/CSV
- [ ] Advanced filtering
- [ ] Real-time notifications
- [ ] Barcode scanning support
- [ ] Multi-language support

---

Built with ❤️ using React + Vite + TailwindCSS
