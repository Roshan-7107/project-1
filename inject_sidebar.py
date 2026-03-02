import os
import glob

features_dir = r"c:\Users\HolyS\OneDrive\Desktop\new\features"
html_files = glob.glob(os.path.join(features_dir, "*.html"))

sidebar_html = """
<!-- SIDEBAR -->
<aside id="sidebar" class="sidebar">
  <div class="sidebar-header">
    <div class="sidebar-title">FEATURES</div>
  </div>
  <div class="sidebar-nav">
    <a href="deepfake.html" class="sidebar-link"><span>👁️</span> Deepfake Detection</a>
    <a href="phishing.html" class="sidebar-link"><span>🎣</span> Phishing Analyzer</a>
    <a href="social-engineering.html" class="sidebar-link"><span>🧠</span> Social Engineering</a>
    <a href="malware.html" class="sidebar-link"><span>📱</span> Mobile Malware</a>
    <a href="password.html" class="sidebar-link"><span>🔐</span> Password Checker</a>
    <a href="ai-content.html" class="sidebar-link"><span>🤖</span> AI Content</a>
    <a href="identity.html" class="sidebar-link"><span>🪪</span> Identity Monitor</a>
    <a href="payment-fraud.html" class="sidebar-link"><span>💳</span> Payment Fraud</a>
    <a href="document.html" class="sidebar-link"><span>📄</span> Document Tampering</a>
    <a href="wifi.html" class="sidebar-link"><span>📡</span> Network Risk</a>
    <a href="chatbot-scam.html" class="sidebar-link"><span>💬</span> Bot Scam Detector</a>
    <a href="chatbot.html" class="sidebar-link"><span>⚡</span> AI Assistant</a>
  </div>
</aside>
"""

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    if "<!-- SIDEBAR -->" in content:
        continue

    # Insert just before <div class="page">
    content = content.replace('<div class="page">', sidebar_html + '\n<div class="page">')

    # Optionally remove original .nav-links from these pages too, to clean up, if user didn't ask it's fine
    # For now just inject sidebar

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print(f"Updated {len(html_files)} files.")
