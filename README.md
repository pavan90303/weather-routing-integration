# Route Awareness - Smart Bus Intelligence System

An advanced, real-time route intelligence, weather hazard monitoring, and passenger stop safety platform built with **Next.js**, **Tailwind CSS**, and **FastAPI**.

---

## 🌟 Key Features

- **🚌 Driver Dashboard**: Real-time telematics, route monitoring, live speed/ETA updates, and hazard radar.
- **🌦️ Dynamic Route Weather**: Real-time meteorological forecasting and corridor hazard warnings powered by Open-Meteo and OpenWeather.
- **🛡️ Stop Safety Analysis**: AI & rule-driven safety scoring, risk level assessment, and intelligent alternative stop recommendations.
- **🗺️ Interactive Route Mapping**: Waypoint tracking, multi-point corridor analysis, and dynamic navigation.
- **👥 Passenger Portal**: Real-time bus tracking, upcoming stop alerts, and arrival estimation.
- **🏢 Fleet Admin Management**: Centralized fleet operations, route health diagnostics, and emergency broadcast dispatch.
- **📖 API Documentation & Swagger**: Integrated FastAPI backend with interactive documentation at `/docs`.

---

## 🏗️ Architecture & Project Structure

```text
weather smart bus/
├── frontend/                 # Next.js 14, React 18, Tailwind CSS, Lucide Icons, Recharts
│   ├── src/
│   ├── package.json
│   ├── next.config.js
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example          # NEXT_PUBLIC_API_URL
├── backend/                  # Python FastAPI, Uvicorn, Pydantic, HTTPX
│   ├── models/
│   ├── modules/
│   ├── config.py
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example          # Backend API keys & server config
├── .gitignore
└── README.md
```

- **External Integrations**:
  - Open-Meteo Geocoding & Weather APIs
  - OpenRouteService & OSRM Routing Engines
  - National Disaster Management / Hazard Feeds

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18 or newer
- **Python**: 3.10 or newer

### 1. Backend Setup

```bash
# Install dependencies
pip install -r backend/requirements.txt

# Copy backend environment config and set keys as needed
cp backend/.env.example backend/.env

# Run the FastAPI server from the project root
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```
The backend will be available at `http://127.0.0.1:8000` (Swagger UI at `/docs`).

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Copy frontend environment config
cp .env.example .env.local

# Start Next.js development server
npm run dev
```
The application will be accessible at `http://localhost:3000`.

---

## ⚙️ Environment Configuration

- **Backend (`backend/.env`):** copy from `backend/.env.example` (`APP_MODE`, `PORT`, `HOST`, `API_PREFIX`, `OPENROUTESERVICE_API_KEY`, `OPENWEATHER_API_KEY`, `ALERT_FEED_URL`).
- **Frontend (`frontend/.env.local`):** copy from `frontend/.env.example` (`NEXT_PUBLIC_API_URL=http://localhost:8000`).

---

## 📄 License
This project is open source and available under the MIT License.
