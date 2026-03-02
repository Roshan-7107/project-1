# APEX SECURE — AI Cybersecurity Platform

## Quick Start

### Option 1: Open directly in browser
Double-click `index.html` — all features work without a server.

### Option 2: Run Python server (recommended)
```bash
cd apex-secure
python3 python/server.py
# Open http://localhost:8080
```

## Project Structure

```
apex-secure/
├── index.html                    ← Main dashboard
├── css/
│   └── main.css                  ← Shared styles (cyberpunk theme)
├── js/
│   └── apex.js                   ← Shared utilities
├── features/
│   ├── deepfake.html             ← Module 01: Deepfake Detection
│   ├── phishing.html             ← Module 02: Phishing URL Analyzer
│   ├── social-engineering.html   ← Module 03: Social Engineering Detector
│   ├── malware.html              ← Module 04: Mobile Malware Scanner
│   ├── password.html             ← Module 05: Password Strength Checker
│   ├── ai-content.html           ← Module 06: AI Content Detection
│   ├── identity.html             ← Module 07: Identity Theft Monitor
│   ├── payment-fraud.html        ← Module 08: Payment Fraud Detection
│   ├── document.html             ← Module 09: Document Tampering
│   ├── wifi.html                 ← Module 10: Network Risk Analyzer
│   ├── chatbot-scam.html         ← Module 11: AI Chatbot Scam Detector
│   └── chatbot.html              ← Module 12: APEX AI Assistant
└── python/
    └── server.py                 ← Python backend with analysis APIs
```

## Python API Endpoints (when running server.py)

| Endpoint | Method | Body |
|---|---|---|
| `/api/analyze/url` | POST | `{"url": "..."}` |
| `/api/analyze/password` | POST | `{"password": "..."}` |
| `/api/analyze/ai-text` | POST | `{"text": "..."}` |
| `/api/analyze/social` | POST | `{"message": "..."}` |

## Technologies
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Python 3 (stdlib only, no pip required)
- **Fonts**: Google Fonts (Orbitron, Share Tech Mono, Rajdhani)

> Educational platform — all analysis is simulated for demonstration purposes.
