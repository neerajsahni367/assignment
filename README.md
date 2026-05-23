# SDA Metadata Portal

A comprehensive **SDA Portal** for discovering, managing, and sharing datasets across departments. Built with React, Node.js/Express, and Ant Design.

## 🚀 Quick Start (< 5 minutes)

### Prerequisites
- **Node.js** v18+ ([Download](https://nodejs.org/))
- **npm** or **yarn** (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))

### 1. Clone the Repository
```bash
git clone -b main https://github.com/neerajsahni367/assignment.git
cd SDA_Assignment
```

### 2. Setup Backend (Terminal 1)
```bash
cd backend
npm install
npm start
```
✅ Backend runs on: **http://localhost:5000**

### 3. Setup Frontend (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend runs on: **http://localhost:5173**

### 4. Open in Browser
Visit: **http://localhost:5173**

---

## 📋 Project Structure

```
sda-metadata-portal/
├── backend/
│   ├── controller/           # Business logic
│   │   └── dataset.controller.js
│   ├── routes/               # API endpoints
│   │   └── dataset.routes.js
│   ├── utils/                # Helper functions
│   │   └── helper.js
│   ├── data/                 # Sample datasets
│   │   └── seed_datasets.json
│   ├── server.js             # Express server entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── features/
│   │   │   ├── dataset/      # Dataset management
│   │   │   │   ├── pages/    # Components (Discovery, Detail, Create)
│   │   │   │   ├── hooks/    # Custom hooks (useSector, useDepartment)
│   │   │   │   ├── routes/   # Dataset routes
│   │   │   │   └── service/  # API calls
│   │   │  
│   │   ├── components/       # Reusable components
│   │   ├── utils/            # API instance & helpers
│   │   ├── App.jsx           # Main app component
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── data/                     # Shared data files
│   └── seed_datasets.json
└── README.md
```

---

## 🎯 Features

### 📊 Dataset Discovery
- **Searchable grid** of all registered datasets
- **Filter by Sector** and **Classification** (Public/Restricted/Confidential)
- Text search across title & description
- Shows dataset count matching filters

### 📖 Dataset Details
- Full metadata view for each dataset
- Department, sector, formats, update frequency
- Record count, coverage area, tags
- Classification badges and status indicators

### ➕ Dataset Registration
- User-friendly form to register new datasets
- Dynamic dropdowns for departments and sectors (auto-populated from existing data)
- Format selection (CSV, XLSX, JSON, API, PDF, GeoJSON)
- Classification selector (Public/Restricted/Confidential)
- Auto-generated dataset IDs following UP-SECTOR-###  format

---

## 🔗 API Endpoints

### Datasets
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/datasets` | Get all datasets (with filters) |
| GET | `/api/datasets/:id` | Get dataset by ID |
| POST | `/api/datasets` | Create new dataset |
| GET | `/api/sectors` | Get all unique sectors |
| GET | `/api/departments` | Get all unique departments |

### Query Parameters (for GET /api/datasets)
```
?sector=Education
?classification=Public
?status=Registered
?search=school
```

---

## 🛠️ Technology Stack

### Backend
- **Express.js** - Web framework
- **CORS** - Cross-origin requests
- **Node.js** - Runtime

### Frontend
- **React 19** - UI library
- **Ant Design** - Component library
- **React Router v7** - Navigation
- **Axios** - HTTP client
- **Vite** - Build tool

### Data
- **JSON** - In-memory data storage (seed_datasets.json)

---

## 🚀 Common Commands

### Backend
```bash
cd backend
npm install          # Install dependencies
npm start            # Start server on port 5000
```

### Frontend
```bash
cd frontend
npm install          # Install dependencies
npm run dev          # Start dev server on port 5173
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

---

## 📝 Sample Data

The project comes with **pre-registered datasets** covering:
- Land & Revenue (Bhulekh UP)
- Education (DISE)
- Health (HMIS)
- Agriculture (Crop Data)
- Infrastructure (Roads)
- Urban Development (Property Tax)
- Rural Development (MNREGS)
- Energy (UPPCL)
- Social Welfare (Anganwadi, Pensions)
- Environment (Air Quality)
- Water & Sanitation (Jal Jeevan Mission)
- Finance (State Budget)
- Law & Order (Crime Statistics)
- Irrigation
- And more...

Located in: `data/seed_datasets.json` and `backend/data/seed_datasets.json`

---

## 🎨 UI Pages

### Public Pages
- **`/datasets`** - Dataset Discovery (Main page)
- **`/dataset/:id`** - Dataset Details Page
- **`/create-dataset`** - Dataset Registration Form
---

## 🔧 Troubleshooting

### Backend won't start
```bash
# Error: Port 5000 already in use
# Solution: Kill the process or change PORT in server.js
```

### Frontend won't connect to backend
```bash
# Check backend is running on http://localhost:5000
# Verify CORS settings in backend/server.js
# Check API_BASE_URL in frontend/src/utils/API_INSTANCE.JS
```

### Module not found errors
```bash
# Reinstall dependencies
cd backend && rm -rf node_modules && npm install
cd frontend && rm -rf node_modules && npm install
```

### Port already in use
```bash
# Backend (default: 5000)
set PORT=5001 && npm start

# Frontend (default: 5173)
npm run dev -- --port 5174
```

---

## 📦 Installation Issues

### npm install fails
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install

# If still failing, try yarn
yarn install
```

### Node version mismatch
```bash
# Check your Node version
node --version

# Need Node 18+? Use nvm
nvm install 18
nvm use 18
```

---

## 📚 File Descriptions

### Backend Files

**`server.js`** - Express server setup and middleware configuration

**`controller/dataset.controller.js`** - Business logic for:
- Fetching datasets (with filters)
- Creating new datasets (with auto-generated IDs)
- Getting sectors and departments

**`routes/dataset.routes.js`** - Route definitions for all dataset endpoints

**`utils/helper.js`** - ID generation functions:
- `generateUniqueId()` - Alternative ID generator

**`data/seed_datasets.json`** - 15 sample datasets

### Frontend Files

**`App.jsx`** - Main app component with route configuration

**`features/dataset/pages/`**:
- `DatasetDiscovery.jsx` - Search & filter page
- `DatasetViewById.jsx` - Detail view page
- `DatasetCreateForm.jsx` - Registration form
- `Home.jsx` - SDA Government Portal For Route View and Create Dataset Page

**`features/dataset/hooks/`**:
- `useSector.js` - Fetch sectors with transformation
- `useDepartments.js` - Fetch departments with transformation
- `useDatasets.js` - Fetch all datasets
- `useFilteredDatasets.js` - Fetch filter data when query passed

**`components/`**:
- `ListingCard.jsx`, `InformationCard.jsx` - 

**`utils/API_INSTANCE.JS`** - Axios instance with base URL

---

## 🎓 Next Steps

1. **Explore Data**: Browse datasets at http://localhost:5173/datasets
2. **Register Dataset**: Try creating a new dataset
3. **Check Backend**: Visit http://localhost:5000/api/datasets in browser



---

## ✨ Quick Tips

- **Departments & Sectors** auto-populate from existing data
- **Dataset IDs** auto-generate based on sector and sequence
- **Classification** tags help organize data access levels
- **Search** works on title, description, and metadata

---
