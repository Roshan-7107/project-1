#!/usr/bin/env python3
"""
APEX SECURE - Python Backend Server
Serves the static HTML files and provides API endpoints for analysis.
Run: python3 server.py
Then open: http://localhost:8080
"""

import http.server
import socketserver
import json
import os
import re
import hashlib
import urllib.parse
from pathlib import Path

PORT = 8080
BASE_DIR = Path(__file__).parent


# ─────────────────────────────────────────────────────────
# ANALYSIS MODULES
# ─────────────────────────────────────────────────────────

def analyze_url(url: str) -> dict:
    """Analyze a URL for phishing indicators."""
    risk = 0
    indicators = []

    try:
        from urllib.parse import urlparse
        parsed = urlparse(url if url.startswith("http") else "https://" + url)
        host = parsed.netloc.lower()

        # HTTPS check
        if not url.startswith("https"):
            indicators.append({"bad": True, "text": "No HTTPS — connection is unencrypted"})
            risk += 25
        else:
            indicators.append({"bad": False, "text": "HTTPS encryption present"})

        # Typosquatting
        typo = ["paypa1", "g00gle", "amaz0n", "faceb00k", "micros0ft", "netfl1x"]
        if any(t in host for t in typo):
            indicators.append({"bad": True, "text": "Typosquatting pattern detected!"})
            risk += 40

        # Excessive hyphens
        if host.count("-") > 2:
            indicators.append({"bad": True, "text": "Excessive hyphens in domain"})
            risk += 20

        # IP address as host
        if re.match(r"\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}", host):
            indicators.append({"bad": True, "text": "IP address used instead of domain"})
            risk += 35

        # Suspicious TLD
        bad_tlds = [".xyz", ".tk", ".ml", ".ga", ".cf", ".gq"]
        if any(host.endswith(t) for t in bad_tlds):
            indicators.append({"bad": True, "text": f"High-risk TLD detected"})
            risk += 25
        else:
            indicators.append({"bad": False, "text": "Standard domain TLD"})

        # Phishing keywords in path
        path = parsed.path + (parsed.query or "")
        phish_words = ["login", "verify", "secure", "account", "update", "confirm", "bank"]
        found = [w for w in phish_words if w in path.lower()]
        if len(found) > 1:
            indicators.append({"bad": True, "text": f"Phishing keywords: {', '.join(found)}"})
            risk += 20

        # Subdomain depth
        if host.count(".") > 3:
            indicators.append({"bad": True, "text": "Multiple subdomains — common phishing tactic"})
            risk += 15
        else:
            indicators.append({"bad": False, "text": "Subdomain structure looks normal"})

    except Exception as e:
        risk = 50
        indicators.append({"bad": True, "text": f"Malformed URL: {str(e)}"})

    return {"score": min(risk, 99), "indicators": indicators}


def analyze_password(password: str) -> dict:
    """Analyze password strength."""
    score = 0
    checks = {
        "length8": len(password) >= 8,
        "length12": len(password) >= 12,
        "upper": bool(re.search(r"[A-Z]", password)),
        "lower": bool(re.search(r"[a-z]", password)),
        "number": bool(re.search(r"[0-9]", password)),
        "special": bool(re.search(r"[^A-Za-z0-9]", password)),
        "noCommon": password.lower() not in ["password", "123456", "qwerty", "admin", "letmein"],
    }
    if checks["length8"]: score += 15
    if checks["length12"]: score += 20
    if checks["upper"]: score += 15
    if checks["lower"]: score += 10
    if checks["number"]: score += 15
    if checks["special"]: score += 20
    if checks["noCommon"]: score += 5

    # Crack time estimate
    char_space = (26 if checks["upper"] else 0) + (26 if checks["lower"] else 0) + \
                 (10 if checks["number"] else 0) + (32 if checks["special"] else 0) or 26
    combos = char_space ** len(password)
    seconds = combos / 1e9 / 2

    def fmt_time(s):
        if s < 1: return "Instant"
        if s < 60: return f"{s:.0f} seconds"
        if s < 3600: return f"{s/60:.0f} minutes"
        if s < 86400: return f"{s/3600:.1f} hours"
        if s < 31536000: return f"{s/86400:.0f} days"
        if s < 3.15e9: return f"{s/31536000:.0f} years"
        return "Centuries+"

    labels = ["VERY WEAK", "WEAK", "MODERATE", "STRONG", "VERY STRONG"]
    label = labels[min(score // 20, 4)]

    return {
        "score": min(score, 100),
        "label": label,
        "checks": checks,
        "crack_time": {
            "basic_pc": fmt_time(seconds / 1000),
            "gpu_cluster": fmt_time(seconds),
            "supercomputer": fmt_time(seconds * 100),
        }
    }


def analyze_text_ai(text: str) -> dict:
    """Detect AI-generated text based on linguistic patterns."""
    ai_markers = [
        "furthermore", "moreover", "it is worth noting", "in conclusion",
        "it is important to", "delve", "comprehensive", "nuanced", "facilitate",
        "leverage", "utilize", "in addition", "as a result", "with respect to",
        "in terms of", "notably", "consequently", "nevertheless", "undoubtedly",
        "pivotal", "multifaceted"
    ]
    lower = text.lower()
    words = text.split()
    sentences = [s.strip() for s in re.split(r"[.!?]+", text) if s.strip()]

    found_markers = [m for m in ai_markers if m in lower]
    marker_score = min(len(found_markers) * 12, 60)

    # Sentence uniformity (AI tends to be more uniform)
    lengths = [len(s.split()) for s in sentences] if sentences else [1]
    avg = sum(lengths) / len(lengths)
    variance = sum((l - avg) ** 2 for l in lengths) / len(lengths)
    burstiness = max(0, 40 - variance)

    # Type-token ratio
    unique_words = len(set(w.lower().strip(".,!?") for w in words))
    ttr = unique_words / len(words) if words else 1
    ttr_score = 30 if ttr < 0.5 else 15 if ttr < 0.65 else 5

    ai_score = min(round(marker_score + burstiness * 0.5 + ttr_score), 97)

    return {
        "ai_score": ai_score,
        "verdict": "LIKELY AI-GENERATED" if ai_score > 50 else "LIKELY HUMAN-WRITTEN",
        "markers_found": found_markers,
        "word_count": len(words),
        "sentence_count": len(sentences),
        "type_token_ratio": round(ttr, 3),
        "burstiness": round(variance, 2),
    }


def analyze_message_social(message: str) -> dict:
    """Detect social engineering tactics in messages."""
    tactics = {
        "urgency": ["immediately", "urgent", "now", "hours", "final notice",
                    "deadline", "expire", "suspended", "asap", "act now"],
        "fear": ["arrest", "legal action", "penalty", "lawsuit", "police",
                 "consequences", "deleted", "terminated", "criminal"],
        "lure": ["won", "winner", "prize", "free", "congratulations",
                 "selected", "lucky", "reward", "claim", "guaranteed"],
        "authority": ["irs", "fbi", "government", "microsoft", "amazon",
                      "bank", "police", "officer", "official", "notice"],
    }

    lower = message.lower()
    found = {}
    risk = 0

    for tactic, words in tactics.items():
        hits = [w for w in words if w in lower]
        if hits:
            found[tactic] = hits
            risk += len(hits) * 8

    has_url = bool(re.search(r"(http|www\.|\.xyz|\.tk)", message, re.I))
    has_phone = bool(re.search(r"\+?\d[\d\s\-]{7,}", message))
    has_money = bool(re.search(r"(\$|£|€|₹)\s*[\d,]+", message, re.I))

    if has_url: risk += 20
    if has_money: risk += 15

    return {
        "score": min(risk, 97),
        "tactics_found": found,
        "has_url": has_url,
        "has_phone": has_phone,
        "has_money": has_money,
        "verdict": "HIGH RISK — Likely Scam" if risk > 60 else "MEDIUM RISK" if risk > 30 else "LOW RISK",
    }


# ─────────────────────────────────────────────────────────
# HTTP SERVER
# ─────────────────────────────────────────────────────────

class ApexHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def do_POST(self):
        path = self.path
        content_length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_length)

        try:
            data = json.loads(body)
        except json.JSONDecodeError:
            self.send_error(400, "Invalid JSON")
            return

        result = None

        if path == "/api/analyze/url":
            result = analyze_url(data.get("url", ""))
        elif path == "/api/analyze/password":
            result = analyze_password(data.get("password", ""))
        elif path == "/api/analyze/ai-text":
            result = analyze_text_ai(data.get("text", ""))
        elif path == "/api/analyze/social":
            result = analyze_message_social(data.get("message", ""))
        else:
            self.send_error(404, "API endpoint not found")
            return

        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(json.dumps(result).encode())

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def log_message(self, format, *args):
        print(f"[APEX] {self.address_string()} - {format % args}")


def main():
    print(f"""
    ╔══════════════════════════════════════╗
    ║     APEX SECURE — Python Backend     ║
    ╠══════════════════════════════════════╣
    ║  Server: http://localhost:{PORT}     ║
    ║  API:    /api/analyze/url            ║
    ║          /api/analyze/password       ║
    ║          /api/analyze/ai-text        ║
    ║          /api/analyze/social         ║
    ╚══════════════════════════════════════╝
    """)

    with socketserver.TCPServer(("", PORT), ApexHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n[APEX] Server stopped.")


if __name__ == "__main__":
    main()
