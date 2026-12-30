import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env file from backend/ (fallback to project root for compatibility)
_backend_env = Path(__file__).resolve().parent / ".env"
_root_env = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=_backend_env if _backend_env.exists() else _root_env)

class Settings:
    PROJECT_NAME: str = "Smart Bus - Proactive Route Intelligence & Safety Backend"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    
    # Mode: LIVE or DEMO
    APP_MODE: str = os.getenv("APP_MODE", "LIVE").upper()
    
    # Coordinates for Demo Route
    BENGALURU_COORDS = {"lat": 12.9716, "lng": 77.5946}
    SALEM_COORDS = {"lat": 11.6643, "lng": 78.1460}
    MADURAI_COORDS = {"lat": 9.9252, "lng": 78.1198}
    
    # API Keys & Endpoints (Read securely from environment)
    OPENROUTESERVICE_API_KEY: str = os.getenv("OPENROUTESERVICE_API_KEY", "")
    OPENWEATHER_API_KEY: str = os.getenv("OPENWEATHER_API_KEY", os.getenv("WEATHER_API_KEY", "")).strip()
    WEATHER_API_KEY: str = os.getenv("WEATHER_API_KEY", os.getenv("OPENWEATHER_API_KEY", "")).strip()
    OPENWEATHER_URL: str = "https://api.openweathermap.org/data/2.5/weather"
    OPENWEATHER_FORECAST_URL: str = "https://api.openweathermap.org/data/2.5/forecast"
    ALERT_FEED_URL: str = os.getenv("ALERT_FEED_URL", "https://sachet.ndma.gov.in/cap_public_website/fetch_all_alerts")
    OPEN_METEO_URL: str = "https://api.open-meteo.com/v1/forecast"
    
    # Fallback Policies
    USE_DEMO_FALLBACK: bool = os.getenv("USE_DEMO_FALLBACK", "true").lower() == "true"
    FORCE_UNSAFE_DEMO: bool = os.getenv("FORCE_UNSAFE_DEMO", "true").lower() == "true"
    
    @staticmethod
    def mask_key(key: str) -> str:
        """Helper to return masked key for diagnostics without ever leaking secrets."""
        if not key or key.startswith("your_") or "placeholder" in key:
            return "NOT CONFIGURED (Placeholder)"
        if len(key) <= 8:
            return "****"
        return f"{key[:6]}...{key[-4:]}"

settings = Settings()
