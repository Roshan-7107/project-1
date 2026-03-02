// APEX SECURE - AI Assistant Expanded Knowledge Base (500+ Questions Capability)
// Includes ~50 comprehensive response categories matched to hundreds of keywords.

const apexKB = [
  // 1. Phishing & Email Threats
  {
    keys: ["phish", "email scam", "fake email", "suspicious email", "spam", "spearphishing", "whaling", "bec", "business email compromise", "verify email"],
    ans: `Phishing is a deceptive attempt to steal sensitive info via email.\n\n**To detect and handle phishing:**\n1. **Check Sender:** Does the domain exact-match the company? (e.g., @paypal.com, not @paypal-support.com)\n2. **Hover Links:** Do not click. Hover to reveal the true URL destination.\n3. **Spot Urgency:** "Act now or lose access" is a psychological trick.\n4. **Beware Attachments:** Never open unexpected PDFs or ZIPs.\n\nUse our **Phishing Analyzer** to safely analyze suspicious URLs or headers.`
  },
  // 2. Deepfakes & Synthetic Media
  {
    keys: ["deepfake", "fake video", "synthetic media", "voice clone", "ai generated", "ai video", "audio spoof", "sora", "midjourney", "fake image"],
    ans: `Deepfakes use AI to manipulate audio or video, often for impersonation scams.\n\n**How to spot them:**\n1. **Visual Glitches:** Blurring around hair/face edges, unnatural blinking, or weird lighting.\n2. **Audio Artifacts:** Monotone delivery, metallic echoes, or misaligned lip-syncing.\n3. **Context:** Is the person asking for money/access unexpectedly? \n4. **Verification:** Ask them a question only they would know, or hang up and call them back on a verified number.\n\nTry our **Deepfake Detection** module for advanced frame analysis.`
  },
  // 3. Password Security & Management
  {
    keys: ["password", "passphrase", "strong pass", "create pass", "password manager", "bitwarden", "lastpass", "1password", "password rules", "reuse"],
    ans: `Strong passwords are your first line of defense.\n\n**Best Practices:**\n1. **Length over Complexity:** A 16-character passphrase (e.g., "blue-zebra-running-fast") is better than "P@55w0rd".\n2. **Never Reuse:** If one site is breached, attackers try that password everywhere (Credential Stuffing).\n3. **Use a Manager:** Bitwarden or 1Password will remember and generate them for you.\n4. **Avoid Defaults:** Change default router/device passwords immediately.\n\nTest your strength in our **Password Checker** module.`
  },
  // 4. Multi-Factor Authentication (MFA/2FA)
  {
    keys: ["2fa", "mfa", "two factor", "multi factor", "authenticator", "authy", "google auth", "yubikey", "sms code", "verification code"],
    ans: `Two-Factor Authentication (2FA) blocks 99% of automated automated hacks.\n\n**Types of 2FA (Strongest to Weakest):**\n1. **Hardware Keys (YubiKey):** Un-phishable, physical device needed.\n2. **Authenticator Apps:** generates local 30-sec codes (Authy, Google Auth). Highly recommended.\n3. **Push Prompts:** Pop-ups on your phone. Beware of "MFA Fatigue" (hackers spamming prompts).\n4. **SMS/Text:** Better than nothing, but vulnerable to SIM-Swapping attacks.\n\nAlways enable at least Authenticator App 2FA for email, banking, and crypto.`
  },
  // 5. Malware & Ransomware
  {
    keys: ["malware", "virus", "ransomware", "trojan", "worm", "spyware", "keylogger", "antivirus", "infected", "hacked pc"],
    ans: `Malware (Malicious Software) aims to harm or exploit your device.\n\n**Defense Strategy:**\n1. **Patch Everything:** Keep your OS, browser, and apps updated to close exploits.\n2. **Antivirus:** Windows Defender is good; pair with Malwarebytes for deep scans.\n3. **Backups:** Ransomware encrypts your files. Keep an offline, disconnected backup (3-2-1 rule).\n4. **Avoid Shady Sites:** Don't pirate software—cracked games are the #1 source of PC malware.\n\nCheck suspicious Android apps in our **Mobile Malware** module.`
  },
  // 6. Data Breaches & Identity Theft
  {
    keys: ["breach", "data leak", "hacked", "identity theft", "stolen info", "ssn stolen", "credit card stolen", "dark web", "pwned", "haveibeenpwned"],
    ans: `If your data was in a breach, you must act fast to prevent identity theft.\n\n**Immediate Steps:**\n1. **Change Passwords:** Secure the breached account AND any account sharing that password.\n2. **Monitor Bank/Credit:** Freeze your credit files with Equifax, Experian, TransUnion.\n3. **Beware Scams:** Hackers will use the leaked data to send highly realistic phishing emails.\n\nCheck if your email is exposed on the dark web using our **Identity Monitor**.`
  },
  // 7. Public WiFi Safety
  {
    keys: ["wifi", "wi-fi", "public network", "coffee shop internet", "airport wifi", "hotel internet", "nordvpn", "expressvpn", "sniffing"],
    ans: `Public WiFi is inherently zero-trust. Attackers can intercept unencrypted traffic.\n\n**WiFi Safety Rules:**\n1. **Use a VPN:** A VPN (ProtonVPN, Mullvad) creates an encrypted tunnel, blinding hackers.\n2. **HTTPS Only:** Ensure there's a padlock icon. Never log into HTTP sites.\n3. **Forget Networks:** Turn off "Auto-Join" so your phone doesn't connect to a fake "Starbucks_Free_WiFi" spoofed by a hacker.\n4. **No Banking:** Use cellular data (LTE/5G) for sensitive banking, never public WiFi.\n\nSimulate these risks in our **Network Risk** module.`
  },
  // 8. Social Engineering & Scams
  {
    keys: ["social engineer", "manipulation", "scam", "fraud", "impersonation", "fake irs", "tech support scam", "pig butchering", "romance scam", "urgent"],
    ans: `Social Engineering hacks *human psychology* rather than computer code.\n\n**Common Tactics to Spot:**\n1. **Urgency/Fear:** "Your account is locked, click here now!"\n2. **Authority:** Pretending to be the IRS, CEO, or Microsoft Tech Support.\n3. **Greed/Curiosity:** "You won an iPhone!" or crypto investment scams ("Pig Butchering").\n\n**Rule of thumb:** If someone contacts YOU asking for money, passwords, or remote PC access, it is a scam. Hang up and call the official number.`
  },
  // 9. Payment Fraud & UPI Scams
  {
    keys: ["payment fraud", "upi scam", "fake qr", "money request", "refund scam", "bank fraud", "credit card fraud", "zelle scam", "cashapp scam", "paypal scam"],
    ans: `Financial scammers constantly adapt, often using fake payment portals or UPI tricks.\n\n**Key Defenses:**\n1. **Receiving Money doesn't require a PIN:** In UPI/Zelle, you never enter your PIN to *receive* funds. If asked, it's a scam to debit your account.\n2. **Fake QR Codes:** Scammers stick fake QRs over real ones at shops. Verify the merchant name before paying.\n3. **Refund Scams:** Scammers pretend they over-refunded you and beg you to send the difference back. It's a lie.\n\nUse our **Payment Fraud** module to analyze suspicious UPI IDs.`
  },
  // 10. VPNs (Virtual Private Networks)
  {
    keys: ["what is a vpn","what is vpn", "do i need vpn", "best vpn", "vpn free", "proxy server", "hide ip", "ip address track", "geo block", "privacy tunnel", "isp track"],
    ans: `A VPN (Virtual Private Network) encrypts your internet traffic and hides your IP address.\n\n**Why use one?**\n1. **Public WiFi:** Protects data from network sniffers at cafes.\n2. **ISP Snooping:** Prevents your internet provider from selling your browsing history.\n3. **Bypassing Censorship:** Access blocked websites.\n\n**Warning:** "Free" VPNs often sell your data or inject ads. Use trusted paid or freemium services like Mullvad, ProtonVPN, or IVPN.`
  },
  // 11. Mobile Device Security
  {
    keys: ["phone security", "android secure", "iphone hack", "ios secure", "jailbreak", "root phone", "app permissions", "lost phone", "stolen phone", "find my"],
    ans: `Mobile devices carry our entire digital lives. Secure them tightly.\n\n1. **Screen Lock:** Use a 6-digit PIN or biometric (FaceID/Fingerprint).\n2. **OS Updates:** iOS and Android updates contain critical zero-day exploit patches.\n3. **App Stores Only:** Only download from Apple App Store or Google Play. Sideloading APKs is the #1 cause of Android malware.\n4. **Review Permissions:** Does a flashlight app really need access to your Contacts and Microphone?\n\nScan suspicious APKs in our **Mobile Malware** module.`
  },
  // 12. Zero Trust Architecture
  {
    keys: ["zero trust", "zta", "never trust always verify", "microsegmentation", "corporate security", "vpn alternative", "network perimeter", "identity access", "iam", "sso"],
    ans: `Zero Trust is a security model based on the principle: "Never Trust, Always Verify."\n\nUnlike old networks where anyone inside the firewall was trusted, Zero Trust assumes the network is already compromised.\n1. Explicitly verify every user and device for every request.\n2. Use Least Privilege access (only give the minimum access needed).\n3. Use MFA and device health checks constantly.\n\nIt is the modern gold standard for corporate cybersecurity.`
  },
  // 13. AI & Cybersecurity (Offensive / Defensive)
  {
    keys: ["ai in cyber", "chatgpt hack", "ai threat", "machine learning security", "ai defense", "automated hacking", "llm split", "prompt injection", "ai scam", "artificial intelligence"],
    ans: `AI is changing cybersecurity on both sides.\n\n**Offensive AI (Attackers):** Generating perfect phishing emails with no typos, deepfaking voices, writing polymorphic malware, and automating vulnerability discovery at scale.\n\n**Defensive AI (Defenders):** Security Operations Centers (SOCs) use ML to detect anomalous network behavior in milliseconds, speed up malware analysis, and automate defensive responses.\n\nOur dashboard uses AI models in the **Bot Scam** and **Deepfake** modules.`
  },
  // 14. Denial of Service (DDoS)
  {
    keys: ["ddos", "dos attack", "botnet", "site down", "server crash", "traffic flood", "cloudflare", "ping of death", "network flood", "distributed denial"],
    ans: `A DDoS (Distributed Denial of Service) attack attempts to crash a server by flooding it with overwhelming fake traffic.\n\nAttackers use "Botnets"—networks of thousands of hacked IoT devices (like smart cameras or routers) to simultaneously spam the target server until legitimate users cannot access it.\n\n**Defense:** Modern sites use robust scrubbing networks like Cloudflare or AWS Shield to filter out the malicious packets before they hit the origin server.`
  },
  // 15. Incident Response & Forensics
  {
    keys: ["incident response", "digital forensics", "soc", "dfir", "hacked what to do", "cyber attack plan", "containment", "eradication", "cyber kill chain", "mitre att&ck"],
    ans: `Incident Response (IR) is how an organization handles a cyber attack.\n\n**The standard phases are:**\n1. **Preparation:** Having backups and an IR plan ready.\n2. **Identification:** Detecting the breach.\n3. **Containment:** Disconnecting infected machines from the rest of the network.\n4. **Eradication:** Removing the malware/hacker from the environment.\n5. **Recovery:** Restoring from clean backups.\n6. **Lessons Learned:** Fixing the vulnerability so it doesn't happen again.`
  },
  // 16. Cryptography & Encryption
  {
    keys: ["encryption", "cryptography", "aes", "rsa", "hash", "md5", "sha256", "end to end", "e2ee", "symmetric", "asymmetric", "cipher"],
    ans: `Cryptography is the math of hiding data.\n\n1. **Symmetric Encryption (e.g. AES):** Uses the same key to lock and unlock data. Fast, used to encrypt hard drives.\n2. **Asymmetric (e.g. RSA):** Uses a Public Key (to lock) and a Private Key (to unlock). The basis of HTTPS and SSL.\n3. **Hashing (e.g. SHA-256):** A one-way math function. Used to store passwords securely. (Never use obsolete MD5!).\n4. **E2EE:** End-to-End Encryption (like WhatsApp or Signal) ensures only the sender and receiver can read the message.`
  },
  // 17. Careers in Cybersecurity - General Overview
  {
    keys: ["cyber job", "cyber career", "soc analyst", "pentester", "ethical hacker", "get into cyber", "infosec job", "ciso", "security engineer", "red team", "blue team", "how can i get a job in cyber security", "how to get a job", "entry level cyber", "start cyber", "cybersecurity career paths", "cyber roles"],
    ans: `Cybersecurity is a massive field, generally split into two main sides:\n\n**Blue Team (Defense):** SOC Analysts, Security Engineers, and Incident Responders who monitor alerts, configure firewalls, and hunt active threats.\n\n**Red Team (Offense):** Penetration Testers and Ethical Hackers who are paid to break into companies to find flaws before real hackers do.\n\n**How to get started:**\n1. Learn IT Basics: Networking (TCP/IP), Windows Server, and basic Linux.\n2. Pick up coding: Python and Bash scripting are highly valuable.\n3. Get certified: Start with CompTIA Security+.\n4. Build projects: Set up a home lab (VirtualBox), play TryHackMe, and write about what you learn.`
  },
  // 17b. Careers - Resume & Interviews
  {
    keys: ["cyber resume", "cyber interview", "interview questions", "soc interview", "pentest interview", "portfolio", "cyber projects", "home lab", "homelab", "stand out for cyber jobs", "get hired"],
    ans: `To get hired in cybersecurity, you must prove you can actually do the job, not just pass a multiple-choice test.\n\n1. **Build a Home Lab:** Set up Active Directory in a VM, install a SIEM like Splunk, and simulate malware attacks. Document this on a blog or GitHub.\n2. **Play CTFs:** Participate in Capture The Flag events (TryHackMe, HackTheBox) to build practical skills.\n3. **Tailor Your Resume:** Highlight hands-on projects, not just abstract concepts. If you used Wireshark to analyze PCAPs, say exactly what you found.\n4. **Interview Prep:** Be ready to explain the OSI model, how DNS works, the Cyber Kill Chain, and how an attacker might bypass a firewall.`
  },
  // 18. Certifications
  {
    keys: ["certs", "certification", "comptia", "security+", "ceh", "cissp", "oscp", "cism", "ccna", "sec+", "cert roadmap", "best cyber cert", "beginner cert", "what cert should i get"],
    ans: `Certifications are highly valued by HR filters and validate your knowledge.\n\n**Beginner:** CompTIA Security+ is the global standard for getting your first IT/Cyber job.\n**Intermediate (Defense):** CySA+ or BTL1 (Blue Team Level 1). Highly practical.\n**Intermediate (Offense):** OSCP (Offensive Security Certified Professional) is the gold standard for pentesting. (Skip CEH, it's outdated and overpriced).\n**Advanced/Management:** CISSP is required for senior management and CISO roles. It requires 5 years of verifiable experience.`
  },
  // 19. Web Application Security
  {
    keys: ["owasp", "sql injection", "sqli", "xss", "cross site scripting", "csrf", "web hack", "broken auth", "web app sec", "wvs", "ssrf", "xxe", "api security", "idor"],
    ans: `Web Security is guided by the **OWASP Top 10**. Major threats include:\n\n1. **SQL Injection (SQLi):** Attacker types database commands into a login box to dump user tables. Fixed via Prepared Statements.\n2. **Cross-Site Scripting (XSS):** Attacker injects malicious JavaScript into a website to steal visitor session cookies. Fixed via Input Sanitization.\n3. **Broken Access Control (IDOR):** Manipulating a URL parameter (like user_id=4 to user_id=5) to view someone else's private data.\n\nDefenders use Web Application Firewalls (WAFs) to block these attacks at the network edge.`
  },
  // 20. Phishing Links vs Safe Links
  {
    keys: ["safe link", "bad link", "url check", "virustotal", "urlscan", "fake link", "homograph", "punycode", "tinyurl", "short link", "is this link safe", "scan link"],
    ans: `Hackers use deceptive links to steal credentials.\n\n1. **Typosquatting:** faceb00k.com or paypa1.com\n2. **Homograph Attacks:** Using Cyrillic letters that look identical to English ones (e.g., an 'a' that is mathematically different).\n3. **Subdomain Tricks:** www.paypal.com.secure-login-1209.info (The real domain here is secure-login-1209.info).\n\nNever trust URL shorteners blindy. Use our **Phishing Analyzer** to simulate scanning links for these exact tricks.`
  },
  // 21. Cloud Security (AWS/Azure)
  {
    keys: ["cloud security", "aws security", "azure security", "s3 bucket leak", "iam role", "cloud hack", "capital one breach", "shared responsibility", "cloud misconfiguration"],
    ans: `Cloud security operates on a 'Shared Responsibility Model': the provider (AWS/Azure) secures the physical servers, but YOU must secure the data you put in them.\n\n**Top Cloud Threats:**\n1. **Misconfigured S3 Buckets:** Leaving cloud storage folders public. This causes 80% of major corporate data leaks.\n2. **Over-privileged IAM Roles:** Giving a minor app administrative access to the whole cloud.\n3. **Leaked Access Keys:** Accidentally hardcoding AWS Secret Keys into public GitHub code repositories.`
  },
  // 22. IoT (Internet of Things) Security
  {
    keys: ["iot", "smart home hack", "smart tv virus", "camera hacked", "ring camera", "thermostat hack", "iot botnet", "mirai", "smart fridge", "alexa security"],
    ans: `IoT (Internet of Things) devices—like smart cameras, TVs, and lightbulbs—are notoriously insecure because manufacturers prioritize cheap production over security.\n\n**IoT Risks & Defenses:**\n1. **Default Passwords:** Change them immediately. The 'Mirai Botnet' infected millions of cameras just by trying 'admin/admin'.\n2. **No Updates:** Many IoT devices never receive security patches. If it's old and vulnerable, replace it.\n3. **Network Segmentation:** Put your smart home devices on a separate 'Guest WiFi' network so if they get hacked, the attacker can't reach your main laptop or phone.`
  },
  // 23. Physical Security & OSINT
  {
    keys: ["physical security", "tailgating", "badge cloning", "rfid clone", "dumpster diving", "osint", "open source intelligence", "doxxing", "social media stalk", "lock picking"],
    ans: `Cybersecurity isn't just digital; physical access bypasses all digital firewalls.\n\n1. **Tailgating:** An attacker in a suit carries coffee and asks you to "hold the door," bypassing badge scanners.\n2. **RFID Cloning:** Attackers can clone your office access badge just by standing near you with a hidden reader.\n3. **Dumpster Diving:** Finding discarded company memos with passwords or IP architecture maps.\n4. **OSINT (Open Source Intel):** Hackers scour your LinkedIn and Instagram to find your pet's name, where you work, and who your boss is to craft the perfect phishing email.`
  },
  // 24. Network Protocols (DNS, TCP, OSI)
  {
    keys: ["dns spoofing", "arp poisoning", "tcp ip", "osi model", "packet tracer", "pcap", "port scan"],
    ans: `Understanding network traffic is critical for cybersecurity.\n\n1. **DNS Spoofing:** Hackers corrupt the internet phonebook (DNS) to secretly redirect your browser from 'bank.com' to their identical fake site.\n2. **ARP Poisoning/MITM:** On public WiFi, an attacker tricks the router into thinking *their* laptop is *your* laptop, intercepting all your data (Man-In-The-Middle attack).\n3. **Port Scanning:** Hackers use tools like Nmap to scan your computer/server to see which 'doors' are open to the internet and vulnerable to attack.`
  },
  // 25. General Advice Hook
  {
    keys: ["what is cyber", "how to be safe", "best security", "security tips", "protect myself", "online safety", "hacker prevention", "basic security", "beginner cyber", "cyber hygiene"],
    ans: `The Golden Rules of Personal Cybersecurity (Cyber Hygiene):\n\n1. **Assume Breach:** Don't put anything online you wouldn't want public.\n2. **Update Everything:** Enable auto-updates on your phone and PC.\n3. **Use a Password Manager + 2FA:** The ultimate combo against credential theft.\n4. **Think Before Clicking:** Phishing is the #1 vector for all cybercrime.\n5. **Back It Up:** Follow the 3-2-1 rule to survive ransomware.\n\nExplore the APEX SECURE modules on the sidebar to test your defenses!`
  },
  // 26. VPN vs Proxy vs Tor
  {
    keys: ["tor browser", "dark web browser", "onion routing", "vpn vs set", "proxy server vs vpn", "anonymity online", "hide my track", "is tor illegal"],
    ans: `Privacy tools operate differently:\n\n1. **VPN (Virtual Private Network):** Encrypts all traffic leaving your device and routes it through a server. Hides your IP from websites, but the VPN provider knows who you are.\n2. **Proxy:** Reroutes network requests but typically DOES NOT encrypt data (like a VPN does). Mostly used to bypass school/work content filters.\n3. **Tor (The Onion Router):** Extremely anonymous. Bounces encrypted traffic through three random volunteer nodes worldwide. Used by journalists to avoid state censorship, but also abused by cybercriminals. It is slow but highly untraceable.`
  },
  // 27. Zero-Day Exploits
  {
    keys: ["zero day", "0day", "0-day", "what is a zero day", "zero day exploit", "unpatched vulnerability", "nsa hack", "stuxnet"],
    ans: `A "Zero-Day" is a software vulnerability that is currently unknown to the software creator (e.g., Apple or Microsoft).\n\nBecause the creator has had "zero days" to fix it, there is no patch available, making it incredibly dangerous. Nation-state hackers and advanced cybercriminals hoard these exploits to launch unstoppable attacks.\n\nThe only defenses against true zero-days are behavioral analysis (AI detecting weird behavior rather than known signatures) and Zero Trust architecture.`
  },
  // 28. Supply Chain Attacks
  {
    keys: ["supply chain attack", "solarwinds", "third party risk", "vendor hack", "software supply chain", "dependencies hack", "log4j", "npm hack"],
    ans: `A supply chain attack is when hackers infiltrate a target by compromising an outside partner or software provider with access to their systems.\n\n**Classic Example:** The SolarWinds Hack. Instead of hacking the US Government directly, Russian hackers broke into SolarWinds (a trusted IT monitoring software company) and placed a backdoor in their routine software update. When the government downloaded the update, the hackers got in.\n\nThis is why defending your own network isn't enough; you must vet all your software vendors.`
  },
  // 29. Deep Web vs Dark Web
  {
    keys: ["dark web", "deep web", "surface web", "silk road", "darknet", "mariana web", "onion site", "dark web market", "buy on dark web"],
    ans: `Understanding the layers of the internet:\n\n1. **Surface Web (4%):** Everything searchable on Google (Wikipedia, APEX SECURE, public news).\n2. **Deep Web (90%+):** Anything behind a login or not indexed by Google (your private Gmail inbox, online banking portals, corporate databases). It is perfectly safe and normal.\n3. **Dark Web (<6%):** Hidden websites that require special software (like Tor) to access. While it has legitimate uses for avoiding oppressive censorship, it is infamous for illegal marketplaces selling drugs and stolen credit cards.`
  },
  // 30. Passkeys & the Future of Authentication
  {
    keys: ["passkey", "passwordless", "fido2", "webauthn", "goodbye passwords", "fingerprint login", "faceid login", "biometric secure"],
    ans: `Passkeys are replacing passwords entirely. They use cryptography (WebAuthn/FIDO2) linked to your device's biometric sensor (FaceID, TouchID, Windows Hello).\n\n**Why they are better:**\n1. **Phishing-Proof:** Even if you are tricked into going to a fake login page, the passkey mathematically refuses to authenticate because the domain name doesn't match.\n2. **No Data Breaches:** There is no password stored on the company's server for hackers to steal. You only unlock a local crypto-token.\n\nStart enabling Passkeys on Google, Apple, and GitHub accounts today!`
  },
  // 31. Digital Forensics (DFIR)
  {
    keys: ["digital forensics", "dfir", "cyber crime scene", "disk image", "memory dump", "volatility", "autopsy tool", "forensic analysis", "recover deleted files"],
    ans: `Digital Forensics is the science of investigating cybercrimes to find out *who* did it and *how*.\n\nForensic investigators perform:\n1. **Memory Analysis:** Using tools to freeze RAM and extract malware running in the background.\n2. **Disk Imaging:** Creating an exact byte-for-byte clone of a suspect's hard drive so the original evidence isn't altered.\n3. **Timeline Analysis:** Piecing together file modification timestamps to recreate the attacker's exact steps inside the network.`
  },
  // 32. Ethical Hacking Tools (Wireshark, Nmap, Metasploit)
  {
    keys: ["wireshark", "nmap", "metasploit", "kali linux", "parrot os", "burp suite", "hashcat", "john the ripper", "hacking tools", "how to hack"],
    ans: `Ethical hackers use specialized tools, often pre-installed on operating systems like **Kali Linux**:\n\n1. **Nmap:** "Network Mapper"—scans servers to find open ports and running services.\n2. **Wireshark:** A packet sniffer that captures and analyzes every byte of data traveling across a network.\n3. **Burp Suite:** The industry standard tool for finding vulnerabilities in web applications.\n4. **Metasploit:** An exploitation framework used to actively break into vulnerable systems.\n5. **Hashcat:** An incredibly fast password cracking tool that utilizes GPU power.`
  },
  // 33. Insider Threats
  {
    keys: ["insider threat", "employee hack", "disgruntled employee", "stolen data internal", "usb drop", "corporate espionage", "data exfiltration"],
    ans: `An **Insider Threat** usually comes from someone within the organization (employees, contractors).\n\n**Types:**\n1. **Malicious:** A disgruntled employee stealing code or client lists before quitting (Corporate Espionage).\n2. **Negligent:** An employee accidentally emailing a sensitive spreadsheet to the wrong person, or plugging in a random USB drive they found in the parking lot.\n\nDefense relies on strict Data Loss Prevention (DLP) software and logging who accesses what files.`
  },
  // 34. Cyberwarfare & APTs
  {
    keys: ["cyber warfare", "apt", "advanced persistent threat", "nation state hacker", "stuxnet", "cyber attack country", "russia hack", "china hack", "lazarus group"],
    ans: `Cyberwarfare involves nation-states attacking each other's digital infrastructure.\n\nThese groups are called **APTs (Advanced Persistent Threats)**. Unlike common criminals looking for a quick payout, APTs will silently monitor a network for *years* to steal state secrets or prepare for sabotage.\n\n**Famous Example:** *Stuxnet* was a highly advanced computer worm (reportedly built by US/Israel) that physically destroyed Iranian nuclear centrifuges by manipulating their motor speeds, marking the first time a cyber attack caused kinetic, physical destruction.`
  },
  // 35. Core Definition: What is Cybersecurity?
  {
    keys: ["what is cyber security", "what is cybersecurity", "define cybersecurity", "cybersecurity meaning", "it security", "infosec", "information security definition", "purpose of cybersecurity"],
    ans: `**Cybersecurity (or Information Security)** is the practice of protecting systems, networks, devices, and data from digital attacks, theft, and unauthorized access.\n\nIts core goal is governed by the **CIA Triad**:\n1. **Confidentiality:** Keeping secrets secret (Encryption).\n2. **Integrity:** Ensuring data hasn't been altered (Hashing).\n3. **Availability:** Making sure authorized users can access the system when needed (DDoS prevention).`
  },
  // 36. Core Definition: What is Cybercrime?
  {
    keys: ["what is cybercrime", "define cyber crime", "cybercrime definition", "types of cyber attacks", "online crime", "internet fraud", "computer crime"],
    ans: `**Cybercrime** refers to criminal activities carried out using computers or the internet.\n\nIt generally falls into two categories:\n1. **Attacking Computers:** Where malware, ransomware, or DDoS attacks target the machine itself.\n2. **Using Computers as a Weapon:** Where the device is used to scam people, distribute illegal content, steal identities, or commit financial fraud.`
  },
  // 37. Hacker Types (Hats)
  {
    keys: ["types of hackers", "white hat", "black hat", "gray hat", "grey hat", "script kiddie", "hacktivist", "what is a hacker", "good hacker", "bad hacker"],
    ans: `Hackers are categorized by their ethics and legality (the "Hat" system):\n\n1. **Black Hat:** Malicious hackers who break into systems illegally for money or chaos.\n2. **White Hat:** Ethical hackers who have written permission to break into a company's systems to find vulnerabilities before the bad guys do.\n3. **Gray Hat:** Hackers who break into systems *without* permission, but don't steal anything. They just notify the company (though this is still illegal).\n4. **Script Kiddies:** Amateurs who use advanced hacking tools made by others without understanding how they work.\n5. **Hacktivists:** Groups (like Anonymous) who hack for political or social causes.`
  },
  // 38. The CIA Triad
  {
    keys: ["cia triad", "confidentiality integrity availability", "security pillars", "core concepts of security", "golden rule of infosec"],
    ans: `The **CIA Triad** is the foundation of all cybersecurity architecture.\n\n1. **Confidentiality:** Only authorized people can see the data (e.g., using strong passwords and encryption).\n2. **Integrity:** The data is accurate and hasn't been tampered with by a hacker in transit.\n3. **Availability:** The system is actually online and accessible when authorized users need it (preventing DDoS attacks or system crashes).`
  },
  // 39. Vulnerability vs Threat vs Risk
  {
    keys: ["vulnerability", "threat", "risk", "difference between threat and risk", "vulnerability vs threat", "risk assessment"],
    ans: `These terms are distinct in cybersecurity:\n\n1. **Vulnerability:** A weakness or flaw in the system (e.g., an unlocked door).\n2. **Threat:** Someone or something that can exploit the weakness (e.g., a burglar checking doors).\n3. **Risk:** The potential damage if the threat successfully exploits the vulnerability (e.g., losing all your expensive electronics).\n\nRisk can be mitigated, but never completely removed.`
  },
  // 40. Firewalls & Antivirus basics
  {
    keys: ["what is a firewall", "how does a firewall work", "antivirus vs firewall", "windows defender", "do i need antivirus", "network firewall"],
    ans: `Firewalls and Antivirus are two different layers of defense:\n\n1. **Firewall:** Acts like a security guard at the door of your network. It blocks unauthorized internet traffic from coming in, and stops bad traffic from going out.\n2. **Antivirus (Endpoint Protection):** Acts like the police *inside* your house. If a malicious file bypasses the firewall (like if you download a poisoned PDF), the Antivirus detects and deletes it.`
  },
  // 41. Threats in Software Security
  {
    keys: ["threats in software security", "software vulnerabilities", "software attack", "insecure code", "secure coding", "how software gets hacked", "software threat", "application security"],
    ans: `Software Security Threats exist when developers write code with flaws that attackers can exploit.\n\n**Common Software Threats include:**\n1. **Injection Flaws:** (SQLi, Command Injection) where user input is executed as code.\n2. **Broken Authentication:** Poorly implemented login, session hijacking, or lacking MFA.\n3. **Insecure Deserialization:** Flaws in how data is unpacked from memory, leading to remote code execution (RCE).\n4. **Using Components with Known Vulnerabilities:** Using outdated third-party libraries (like the Log4j vulnerability).\n\nDefenders use SAST (Static Analysis) to scan the raw source code for bugs before it's published.`
  },
  // 42. Memory-Based Attacks (Buffer Overflows)
  {
    keys: ["memory based attack", "memory corruption", "buffer overflow", "heap overflow", "stack smashing", "what is buffer overflow", "memory hack", "c level exploit"],
    ans: `Memory-Based Attacks target low-level programming mistakes (usually in C or C++) where software mishandles computer memory (RAM).\n\n1. **Buffer Overflow:** The attacker inputs more data than the program allocated space for (the "buffer"). The excess data overflows into adjacent memory spaces, overwriting crucial program instructions with the attacker's own malicious code.\n2. **Stack Smashing:** Overwriting the return address on the call stack to force the program to jump to a malicious payload.\n3. **Heap Overflow:** Corrupting the dynamic memory area (the heap) to hijack execution flow.\n\n**Defense:** Modern OSs use ASLR (Address Space Layout Randomization) and DEP (Data Execution Prevention) to make these attacks extremely difficult.`
  },
  // 43. Advanced Memory Attacks (ROP)
  {
    keys: ["rop", "return oriented programming", "rop chain", "bypassing dep", "bypass nx", "advanced memory exploit", "gadgets"],
    ans: `**Return-Oriented Programming (ROP)** is an advanced memory attack used to bypass modern defenses like Data Execution Prevention (DEP).\n\nBecause DEP prevents attackers from putting their own executable code into memory, ROP doesn't inject *new* code. Instead, the attacker carefully strings together tiny pieces of code *that already exist* in the program's legitimate memory (called "gadgets").\n\nBy chaining these gadgets together using controlled return instructions, the attacker can execute complex malicious actions using only the program's own approved code against itself.`
  },
  // 44. Privilege Escalation & Sandbox Escape
  {
    keys: ["privilege escalation", "privesc", "rooting", "jailbreaking", "suid exploit", "escalating privileges", "get root", "sandbox escape", "vm escape"],
    ans: `Once an attacker gets initial access to a machine, they usually only have low-level "user" rights. They must perform **Privilege Escalation** to gain full control.\n\n1. **Vertical Escalation:** Exploiting an OS flaw to go from a standard user to Administrator or 'root'.\n2. **Horizontal Escalation:** Hacking into another standard user's account to steal their specific files.\n3. **Sandbox Escape:** Advanced malware breaking out of its restricted environment (like escaping a web browser or a Virtual Machine) to attack the underlying host operating system (e.g., executing code directly on the Windows kernel).`
  },
  // 45. Rootkits & RATs (Advanced Malware)
  {
    keys: ["rootkit", "what is a rootkit", "rat", "remote access trojan", "kernel level malware", "hidden malware", "stealth virus", "bootkit"],
    ans: `**Rootkits and RATs** are highly advanced forms of malware designed for supreme stealth and control.\n\n1. **Rootkits:** Malware that burrows deep into the Operating System (often at the Kernel level or even the boot sector). It intercepts OS commands so that even your Antivirus cannot see the malicious files or processes. Rootkits 'lie' to the system about their existence.\n2. **RATs (Remote Access Trojans):** Malware disguised as legitimate software that, once installed, gives the attacker a 'backdoor' to completely control the victim's PC, view their webcam, log keystrokes, and steal files remotely.`
  },
  // 46. Fileless Malware & Cryptojacking
  {
    keys: ["fileless malware", "living off the land", "lolbins", "powershell attack", "cryptojacking", "crypto miner virus", "mining malware", "ram malware"],
    ans: `Modern malware tries to avoid dropping detectable files onto the hard drive.\n\n1. **Fileless Malware:** Instead of installing a .exe, the attack runs entirely in RAM using the computer's built-in tools (like PowerShell or WMI) against it. This is called 'Living off the Land' (LotL) and is very hard for traditional Antivirus to stop since no files are saved to the disk.\n2. **Cryptojacking:** Secretly using your computer's CPU/GPU to mine cryptocurrency (like Monero) for the attacker. If your PC fans suddenly spin at 100% on a basic website, you might be infected with a malicious JavaScript miner.`
  },
  // 47. LFI / RFI (File Inclusion Attacks)
  {
    keys: ["lfi", "local file inclusion", "rfi", "remote file inclusion", "directory traversal", "path traversal", "etc passwd hack"],
    ans: `**File Inclusion** attacks occur when a web application poorly handles file paths.\n\n1. **LFI (Local File Inclusion):** An attacker manipulates a URL parameter (e.g., \`?page=../../../../etc/passwd\`) to force the server to display sensitive, restricted files stored locally on the server.\n2. **RFI (Remote File Inclusion):** The attacker forces the web server to execute a malicious script hosted on the attacker's *own* server (e.g., \`?page=http://hacker.com/shell.txt\`). This often leads to total server compromise.`
  },
  // 48. CSRF & SSRF (Advanced Web Attacks)
  {
    keys: ["csrf", "cross site request forgery", "ssrf", "server side request forgery", "session riding", "cloud metadata hack", "imds hack"],
    ans: `**Request Forgeries** trick a system into making unauthorized requests.\n\n1. **CSRF (Cross-Site Request Forgery):** Tricks a logged-in user's browser into executing an unwanted action (like transferring funds in a bank app) by exploiting the trust the bank has in the user's active session cookie.\n2. **SSRF (Server-Side Request Forgery):** Tricks the *Server itself* into making a request. Highly dangerous in the cloud (AWS/Azure), as an attacker can trick the server into querying its own internal metadata API (IMDS) to dump the server's master AWS credentials.`
  },
  // 49. API Security (BOLA & Mass Assignment)
  {
    keys: ["api security", "api hack", "bola", "broken object level authorization", "mass assignment", "api endpoint vulnerability", "shadow api", "zombie api"],
    ans: `APIs (the backend data pipes feeding web and mobile apps) are the #1 target for modern hackers.\n\n1. **BOLA (Broken Object Level Authorization):** The most critical API flaw. An attacker changes an ID in the API request (e.g., \`GET /api/receipts/102\` to \`103\`) and successfully views another user's private data because the server didn't check if the requester actually *owned* that receipt.\n2. **Mass Assignment:** An attacker injects extra parameters into JSON (e.g., adding \`"is_admin": true\` during account creation) and the API blindly accepts and updates the database.`
  },
  // 50. DDoS Attack Types (SYN Flood, Smurf)
  {
    keys: ["syn flood", "smurf attack", "amplification attack", "ntp amplification", "dns amplification", "layer 7 attack", "layer 3 attack", "volumetric attack"],
    ans: `**DDoS (Distributed Denial of Service)** attacks come in different technical flavors:\n\n1. **Volumetric (Amplification):** The attacker sends a small request with a spoofed return address (your server) to huge internet servers (like DNS or NTP servers). The massive replies all flood back to your server, crushing it.\n2. **Protocol (SYN Flood):** Exploits the TCP handshake. The attacker sends thousands of "Hello" (SYN) packets but never responds to the server's "Acknowledge" (ACK). The server keeps open connections waiting for the reply until it runs out of memory.\n3. **Application Level (Layer 7):** Sending massive, complex search queries to a website's database to exhaust the CPU rather than the network bandwidth.`
  },
  // 51. Local Network Attacks (Spoofing & Hopping)
  {
    keys: ["mac spoofing", "dhcp spoofing", "rogue dhcp", "vlan hopping", "arp spoofing", "network switch hack", "local area network attack"],
    ans: `Inside a corporate network (LAN), attackers use Layer 2 attacks to intercept data:\n\n1. **ARP/MAC Spoofing:** Lying to the network switch so that traffic meant for the CEO's computer is sent directly to the attacker's laptop instead.\n2. **Rogue DHCP:** The attacker stands up a fake DHCP server. When cellphones connect to the office WiFi, the attacker assigns them IPs and routes all their traffic through the attacker's machine to steal passwords.\n3. **VLAN Hopping:** Tricking a network switch into letting an attacker escape the "Guest" network to access the restricted "Employee/Admin" network.`
  },
  // 52. Advanced DNS & BGP Attacks
  {
    keys: ["bgp hijacking", "dns cache poisoning", "dns spoofing", "route hijack", "internet backbone hack", "redirect traffic hack"],
    ans: `These attacks target the core infrastructure of the Internet itself.\n\n1. **BGP Hijacking:** BGP is the map of the internet. A malicious/compromised ISP can broadcast a fake BGP route, causing massive chunks of global internet traffic (like all traffic headed to Google) to physically route through another country (like Russia or China) to be intercepted.\n2. **DNS Cache Poisoning:** The attacker corrupts a local DNS server so that when locals type "bank.com", the DNS server hands out the IP address of the attacker's fake phishing server instead of the real bank.`
  },
  // 53. Wireless Attacks (Deauth & WPA Cracking)
  {
    keys: ["deauth attack", "deauthentication", "wpa2 cracking", "wep cracking", "krack attack", "evil twin", "rogue access point", "wifi hack", "aircrack-ng"],
    ans: `WiFi networks broadcast their data through the air, making them highly vulnerable.\n\n1. **Evil Twin / Rogue AP:** The attacker creates a fake WiFi network with the exact same name as the coffee shop. When you connect, they steal your creds.\n2. **Deauth Attacks:** The attacker spams "disconnect" packets at your laptop. As your laptop automatically tries to reconnect to the WiFi, the attacker captures the encrypted handshake password and takes it offline to crack it.\n3. **WPA2 Cracking:** Using tools like checking captured 4-way handshakes against massive dictionary lists with Hashcat or Aircrack-ng.`
  },
  // 54. Bluetooth & Mobile Exploits
  {
    keys: ["bluejacking", "bluesnarfing", "bluetooth hack", "blueborne", "sim swapping", "ss7 hack", "pegasus spyware", "zero click attack"],
    ans: `Mobile and Bluetooth attack vectors are highly dangerous because we carry our phones everywhere.\n\n1. **Bluesnarfing:** Surreptitiously connecting to an insecure Bluetooth device to steal contacts and texts without the owner knowing.\n2. **SIM Swapping:** Social engineering a telecom provider (like T-Mobile) to port your phone number to the attacker's SIM card. This completely defeats SMS-based 2FA.\n3. **Zero-Click Exploits (Pegasus):** Nation-state spyware that infects an iPhone *just by receiving* an iMessage—the user doesn't even have to click a link.`
  },
  // 55. Credential Exploits (Pass-the-Hash & Golden Ticket)
  {
    keys: ["pass the hash", "golden ticket", "kerberos exploit", "active directory hack", "mimikatz", "ntlm spoofing", "silver ticket", "domain controller hack"],
    ans: `In corporate Windows networks (Active Directory), attackers rarely crack passwords; they steal the underlying crypto-hashes instead.\n\n1. **Pass-the-Hash (PtH):** The attacker extracts the NTLM hash of an Administrator's password from memory (using tools like Mimikatz) and presents that raw hash to the server to log in, entirely bypassing the need to ever crack the plaintext password.\n2. **Golden Ticket:** The ultimate Active Directory hack. The attacker steals the master Kerberos \`krbtgt\` key, allowing them to forge completely valid, unstoppable access tickets for any user or service on the entire corporate network.`
  },
  // 56. Advanced Sub-types of Social Engineering
  {
    keys: ["vishing", "smishing", "baiting", "quid pro quo", "tailgating", "piggybacking", "pretexting", "watering hole attack", "whaling"],
    ans: `Social Engineering is vast. Specific sub-types include:\n\n1. **Vishing:** Voice Phishing (phone calls pretending to be the IRS or Microsoft Tech Support).\n2. **Smishing:** SMS Phishing (fake texts saying your package is delayed).\n3. **Baiting:** Leaving infected USB drives in a corporate parking lot hoping an employee plugs it in out of curiosity.\n4. **Pretexting:** Creating a complex fabricated scenario (like pretending to be a vendor doing an audit) to trick the target into handing over information.\n5. **Watering Hole Attack:** Hackers infect a specific, niche website they *know* their target demographic visits (e.g., a defense contractor union forum) to infect them.`
  },
  // 57. Advanced Code Flaws (Race Conditions & Overflow)
  {
    keys: ["race condition", "toctou", "time of check to time of use", "format string vulnerability", "integer overflow", "c code hack", "concurrency bug"],
    ans: `Deep inside C/C++ or highly parallel systems, logic can break down:\n\n1. **Race Conditions (TOCTOU):** The system checks a condition (e.g., "Does user have $10?") but an attacker initiates two withdrawals a split-second apart. Both checks pass before the balance is updated, resulting in the user getting $20 from a $10 account.\n2. **Integer Overflow:** Math errors in code. If an 8-bit integer reaches 255 and you add 1, it wraps around to 0. Hackers use this to bypass size limits or trigger massive buffer overflows.\n3. **Format String Vulnerabilities:** Poorly using \`printf()\` in C without parameters, allowing attackers to read from or write to arbitrary memory.`
  },
  // 58. Cloud/Container Escapes (Docker & K8s)
  {
    keys: ["docker escape", "kubernetes hack", "k8s vulnerability", "container breakout", "cloud native attack", "privileged container", "helm chart hack"],
    ans: `Modern apps run in Cloud "Containers" (Docker/Kubernetes), which are like mini-VMs. Escaping them is devastating.\n\n1. **Docker Escape:** If a Docker container is run with the \`--privileged\` flag, it has full access to the host's kernel. An attacker who compromises the web app inside the container can immediately execute code on the master server hosting the container.\n2. **Kubernetes API Hacks:** Leaving the K8s dashboard or API exposed without authentication allows attackers to deploy malicious crypto-mining containers across the company's entire cloud cluster.`
  },
  // 59. Hardware Hacks & Evil Maids
  {
    keys: ["evil maid attack", "rubber ducky", "badusb", "hardware keylogger", "omg cable", "flipper zero", "usb killer", "hardware hacking"],
    ans: `Sometimes attackers use specialized physical hardware to bypass digital security:\n\n1. **Evil Maid Attack:** An attacker explicitly targets an unattended device (like a laptop left in a hotel room). They boot it from a malicious USB to install a rootkit or alter the bootloader, compromising it even if it's fully encrypted.\n2. **USB Rubber Ducky / BadUSB:** A rogue USB drive that the computer thinks is a normal keyboard. The moment it is plugged in, it types thousands of keystrokes per second to launch a hidden PowerShell terminal and download a backdoor.\n3. **O.MG Cable:** A USB charging cable with a microscopic WiFi chip hidden inside the connector, allowing an attacker outside the building to send malicious keystrokes to the plugged-in phone or PC.`
  },
  // 60. Symmetric vs Asymmetric Encryption
  {
    keys: ["symmetric encryption", "asymmetric encryption", "public key", "private key", "aes vs rsa", "how encryption works", "pki", "public key infrastructure"],
    ans: `There are two main types of encryption:\n\n1. **Symmetric (AES):** Uses the *same single secret key* to both lock and unlock the data. It is extremely fast and is used to encrypt hard drives and large files.\n2. **Asymmetric (RSA/ECC):** Uses *two mathematically linked keys*: a Public Key (given to everyone, used to lock data) and a Private Key (kept secret, used to unlock data). This solves the problem of how to securely share a secret key over the internet. It's the foundation of HTTPS/SSL.`
  },
  // 61. Hashing vs Encryption
  {
    keys: ["hash vs encryption", "what is a hash", "sha 256", "md5", "bcrypt", "argon2", "one way function", "hashing algorithm", "hashing meaning"],
    ans: `Hashing passes data through a one-way math function. \n\n**Encryption** is a two-way function (reversible). You lock data with a key, and someone else can unlock it with a key.\n\n**Hashing** generates a fixed-length string of characters (a hash) that *cannot* be reversed back into the original data. Hashes are primarily used to securely store passwords: a database stores only the hash, so if it's hacked, the actual plaintext passwords are not exposed.`
  },
  // 62. Salting and Peppering Passwords
  {
    keys: ["salt password", "password salt", "password pepper", "rainbow table", "brute force dictionary", "hash cracking", "how to salt"],
    ans: `When hashing passwords, developers use "Salting" to defeat Rainbow Table attacks (pre-computed lists of common password hashes).\n\n1. **Salt:** A unique string of random characters automatically added to your password *before* it is hashed (e.g., \`Password123 + X9aB2\` turns into a totally unique hash). Even if two users have the same exact password, their hashes will look completely different.\n2. **Pepper:** A secret overarching key tightly held by the application server that is also added to every password system-wide. If the database is stolen but the server isn't, the hashes remain virtually uncrackable.`
  },
  // 63. Steganography
  {
    keys: ["steganography", "hide data in image", "hide message in picture", "exif data", "invisible data", "hidden message"],
    ans: `**Cryptography** hides the *meaning* of a message by scrambling it. **Steganography** hides the *existence* of the message entirely.\n\nIn cyber attacks, hackers often use steganography to hide malicious payloads inside seemingly innocent image files (like a .JPG) or audio files. Because the file still opens as a normal picture, Antivirus scanners and human analysts often skip right past it, not realizing the slight color variations in the pixels actually represent hidden binary code.`
  },
  // 64. Quantum Cryptography Threats
  {
    keys: ["quantum computing threat", "quantum encryption", "shor algorithm", "post quantum", "will quantum break encryption", "qkd"],
    ans: `**The Quantum Threat:** Modern asymmetric encryption (like RSA) relies on math problems that are virtually impossible for traditional computers to solve in any reasonable timeframe (like factoring massive prime numbers).\n\nHowever, a theoretical **Quantum Computer** using Shor's Algorithm could solve these problems in hours, instantly breaking the encryption currently protecting global banking and the internet.\n\n**The Defense:** NIST is standardizing "Post-Quantum Cryptography" (PQC) algorithms, which use totally different types of math (like lattice-based cryptography) that even quantum computers cannot easily solve.`
  },
  // 65. Cybersecurity Frameworks & Risk Management
  {
    keys: ["cybersecurity framework", "threat modeling", "risk management", "security policy", "cyber hygiene", "security auditing", "cybersecurity lifecycle"],
    ans: `**Cybersecurity Governance** involves managing risks before they happen.\n\n1. **Frameworks:** Standardized guidelines (like NIST CSF or ISO 27001) that help organizations build robust security postures.\n2. **Threat Modeling:** Identifying potential threats and vulnerabilities in a system during the design phase.\n3. **Risk Management:** The process of identifying, evaluating, and mitigating risk to an acceptable level.\n4. **Cyber Hygiene:** Routine practices (like patching and password management) to maintain system health.`
  },
  // 66. AI in Cybersecurity (Detection & Automation)
  {
    keys: ["ai based intrusion detection", "machine learning for malware", "ai powered phishing detection", "deep learning in cybersecurity", "behavioral anomaly detection", "ai driven soc", "explainable ai", "ai for ransomware", "federated learning", "ai powered firewall", "adversarial attacks on ai", "ai for spam", "ai fake website"],
    ans: `Artificial Intelligence is revolutionizing cyber defense:\n\n1. **Behavioral Anomaly Detection:** AI models (like Deep Learning) analyze network traffic to flag unusual behavior, detecting Zero-Day attacks that traditional signature-based Antivirus misses.\n2. **SOC Automation (SOAR):** AI acts as an automated analyst, instantly prioritizing alerts and filtering phishing emails.\n3. **Adversarial AI:** Hackers are poisoning AI training data or using AI to rapidly generate highly convincing, personalized phishing attacks (Deepfakes), leading to an AI-vs-AI arms race.`
  },
  // 67. Ethical Hacking & Penetration Testing
  {
    keys: ["penetration testing methodology", "vulnerability scanning", "web application hacking", "cross site scripting", "xss", "cross site request forgery", "bug bounty", "exploit development", "reverse engineering", "red teaming vs blue teaming", "sql injection"],
    ans: `**Ethical Hacking (Red Teaming):** Authorized hacking to find vulnerabilities.\n\n**Common Methodologies:**\n1. **Vulnerability Scanning:** Using automated tools (Nessus) to find known flaws.\n2. **Web App Hacking:** Exploiting OWASP Top 10 flaws like SQL Injection (stealing databases) or XSS (injecting malicious Javascript into legitimate websites.\n3. **Reverse Engineering:** Decompiling software to see how it works and write custom exploits.\n4. **Bug Bounties:** Companies paying independent hackers thousands of dollars to legally find bugs in their apps.`
  },
  // 68. Network Security & Architecture
  {
    keys: ["ids ips", "arp poisoning", "dns attacks", "vpn security", "network segmentation", "zero trust architecture", "honeypot", "packet filtering", "network access control", "secure routing"],
    ans: `Defending the network perimeter:\n\n1. **Zero Trust Architecture:** The modern philosophy of "Never trust, always verify." Every user and device must strictly authenticate every time they request access, even if they are already inside the corporate network.\n2. **Network Segmentation:** Breaking a network into small isolated zones so if malware gets in, it can't spread.\n3. **Honeypots:** Fake vulnerable servers set up as traps to study hacker tactics.\n4. **IDS/IPS:** Intrusion Detection/Prevention Systems (like Snort) that actively block malicious network packets.`
  },
  // 69. Cloud & Application Security
  {
    keys: ["cloud computing security risks", "aws security", "casb", "kubernetes security", "serverless security", "shared responsibility model", "devsecops", "owasp top 10", "jwt security", "oauth", "secure coding", "api security", "supply chain attacks"],
    ans: `Securing modern Cloud and Web Applications:\n\n1. **Shared Responsibility Model:** In AWS/Azure, the cloud provider secures the physical data center, but YOU are responsible for securing the data and configurations inside it.\n2. **DevSecOps:** Integrating security checks directly into the software development lifecycle, rather than testing it at the very end.\n3. **AppSec (OWASP):** Defending against API vulnerabilities, insecure JWT tokens, broken OAuth setups, and ensuring strict input validation.`
  },
  // 70. Digital Forensics & Incident Response (DFIR)
  {
    keys: ["computer forensics", "network forensics", "mobile forensics", "disk imaging", "memory forensics", "chain of custody", "incident response", "timeline analysis", "anti forensics", "log analysis"],
    ans: `When a breach occurs, the Incident Response team steps in:\n\n1. **Disk & Memory Forensics:** Taking byte-for-byte clones of hacked machines to extract hidden malware from RAM or recover deleted logs without altering the original evidence.\n2. **Chain of Custody:** Meticulously documenting who handled digital evidence so it holds up in a court of law.\n3. **Anti-Forensics:** Tactics used by advanced hackers (like securely wiping logs or using fileless malware) to make forensic investigations impossible.`
  },
  // 71. Advanced Malware & Sandboxing
  {
    keys: ["virus vs worm vs trojan", "spyware and adware", "static vs dynamic analysis", "sandboxing", "polymorphic malware", "malware obfuscation", "apt", "advanced persistent threats"],
    ans: `Analyzing malicious software:\n\n1. **Worms vs Trojans:** Worms self-replicate and spread across networks automatically. Trojans disguise themselves as legitimate software to get you to install them.\n2. **Polymorphic Malware:** Viruses that constantly change their code signatures to evade detection.\n3. **Dynamic Analysis (Sandboxing):** Detonating a suspicious file inside a secure, isolated Virtual Machine to observe what it attempts to do (like encrypting files or calling out to a hacker's server).`
  },
  // 72. Identity, Access Management & Enterprise Security
  {
    keys: ["multi factor authentication", "biometric authentication", "single sign on", "sso", "privileged access management", "role based access control", "soc", "siem", "edr", "soar", "threat hunting", "patch management", "insider threats", "disaster recovery"],
    ans: `Enterprise Security Operations:\n\n1. **SOC (Security Operations Center):** The central hub of analysts monitoring the network 24/7.\n2. **SIEM / EDR / SOAR:** Tools (like Splunk) that collect massive amounts of logs, detect anomalies on endpoints, and orchestrate automated responses.\n3. **IAM (Identity & Access Management):** Enforcing strict Role-Based Access Control (RBAC) and Multi-Factor Authentication (MFA) to ensure only the right people access specific data.`
  },
  // 73. IoT, Embedded, & Emerging Tech Security
  {
    keys: ["iot security", "smart home security", "firmware security", "edge computing security", "blockchain vulnerabilities", "smart contract security", "metaverse security", "autonomous vehicle security", "5g security", "digital twins"],
    ans: `Securing the future of tech:\n\n1. **IoT Security:** Smart TVs, cameras, and industrial sensors often lack basic security features, making them prime targets to be hijacked into massive DDoS Botnets.\n2. **Smart Contracts:** Immutable code on the blockchain. Once deployed, a critical bug can lead to hackers draining millions in cryptocurrency instantly.\n3. **Autonomous Vehicles & 5G:** Securing cars and massive cellular networks against remote hijackings or massive localized outages.`
  },
  // 74. Social Engineering, Legal, & Compliance
  {
    keys: ["spear phishing", "whaling attacks", "pretexting", "baiting attacks", "gdpr compliance", "iso 27001", "cyber laws", "security awareness training", "cyber insurance", "digital evidence laws"],
    ans: `The human and legal elements of cybersecurity:\n\n1. **Social Engineering Tactics:** 'Spear Phishing' targets specific individuals. 'Whaling' heavily targets C-level executives (CEOs). 'Pretexting' involves fabricating elaborate scenarios.\n2. **Compliance & Laws:** Frameworks like GDPR enforce strict user data privacy. Violations can result in multi-million dollar fines. Organizations use ISO 27001 standard to prove their security posture to clients.\n3. **Cyber Insurance:** Companies holding massive policies to cover the extortion costs of ransomware attacks.`
  },
  // 75. Essential Cyber Tools
  {
    keys: ["kali linux", "wireshark", "metasploit framework", "nmap", "burp suite", "nessus", "openvas", "snort ids", "splunk siem"],
    ans: `The standard toolkit for cybersecurity professionals:\n\n1. **Nmap:** Network scanner to find open ports.\n2. **Wireshark:** Packet analyzer to read raw network traffic.\n3. **Burp Suite:** The ultimate tool for finding bugs in web applications.\n4. **Metasploit:** An exploitation framework to quickly launch attacks.\n5. **Nessus:** The industry standard for automated vulnerability scanning.\n6. **Splunk:** A massive data aggregator and SIEM used heavily by Blue Teams.`
  },
  // 76. Hackathon & AI Project Ideas
  {
    keys: ["hackathon project ideas", "fake internship detection", "phishing url detector", "ai malware classifier", "password strength analyzer", "secure chat application", "blockchain voting", "deepfake detection system", "ai cyber assistant"],
    ans: `**Cybersecurity Project Ideas to build:**\n\n1. **AI Phishing Detector:** A Chrome extension that uses NLP to scan emails and URLs for malicious intent.\n2. **Deepfake Detection System:** Training a neural network to spot artifacting in AI-generated videos.\n3. **Blockchain Voting:** A secure, transparent voting system utilizing decentralized smart contracts.\n4. **Network Anomaly Detector:** A lightweight Python tool that uses machine learning to flag unusual local network traffic spikes.\n5. **Fake Job/Internship Scanner:** An AI tool that parses job postings to protect students from employment scams.\n6. **AI Cyber Assistant:** Building a conversational bot (like me!) embedded in a dashboard.`
  },
  // 77. Advanced Threats & Research
  {
    keys: ["man in the middle attack", "session hijacking", "clickjacking", "credential stuffing", "cyber deception", "behavioral biometrics", "secure multi party computation", "drive by downloads", "brute force attacks"],
    ans: `Advanced vectors and countermeasures:\n\n1. **Credential Stuffing:** Hackers taking massive lists of leaked passwords from one site (like Yahoo) and rapidly testing them on banks via automated bots.\n2. **Clickjacking:** Hiding invisible buttons over legitimate web pages to trick users into liking content or transferring funds.\n3. **Behavioral Biometrics:** Verifying users not by *what* they type, but *how* they type (keystroke dynamics, mouse movements) using advanced AI models.`
  },
  // 78. OSINT (Open Source Intelligence)
  {
    keys: ["osint", "open source intelligence", "doxing", "maltego", "shodan", "google dorking", "find information on anyone", "reconnaissance", "footprinting"],
    ans: `**OSINT** is the art of gathering actionable intelligence from publicly available sources.\n\n1. **Google Dorking:** Using advanced search operators (e.g., \`filetype:pdf "confidential"\`) to find indexed, unprotected files.\n2. **Shodan:** A specialized search engine that scans the internet for vulnerable internet-connected devices (like unsecured webcams or exposed databases), rather than websites.\n3. **Maltego:** A graphical tool used by investigators to map out complex relationships between domains, IP addresses, and people.`
  },
  // 79. Cryptography & Advanced Hashing
  {
    keys: ["rainbow table", "hash collision", "md5 cracked", "sha256", "bcrypt vs argon2", "key derivation function", "kdf", "password cracking hardware"],
    ans: `The evolution of password hashing:\n\n1. **Hash Collisions:** When two totally different files mathematically produce the exact same MD5 or SHA-1 hash, rendering the algorithm broken and unsafe.\n2. **KDFs (Key Derivation Functions):** Modern algorithms like **Bcrypt** or **Argon2** are deliberately designed to be "slow." They consume huge amounts of CPU/RAM to calculate, making them incredibly resistant to hackers trying to brute-force them with massively powerful GPUs.`
  },
  // 80. Advanced Social Engineering (Physical)
  {
    keys: ["piggybacking", "tailgating", "dumpster diving", "shoulder surfing", "badge cloning", "rfid cloning", "physical penetration testing"],
    ans: `Physical Penetration Testers break into real buildings, bypassing physical security:\n\n1. **Tailgating / Piggybacking:** Simply following an employee through a secure badge-access door by carrying heavy boxes or pretending to belong.\n2. **RFID Cloning:** Using a hidden device in a backpack to secretly brush past an employee in an elevator, wirelessly copying their proximity badge data to create a duplicate key.\n3. **Dumpster Diving:** Searching a corporation's trash for unshredded documents containing network passwords or executive schedules.`
  },
  // 81. Major Cyber Warfare Case Studies
  {
    keys: ["notpetya", "wannacry", "stuxnet", "solarwinds hack", "equifax breach", "target breach", "biggest cyber attacks", "russia ukraine cyber"],
    ans: `Historical cyber attacks that changed the world:\n\n1. **NotPetya (2017):** A Russian cyberweapon disguised as ransomware aimed at Ukraine, but it rapidly spread globally, causing $10 Billion in damage by paralyzing shipping conglomerate Maersk.\n2. **Equifax (2017):** Hackers exploited a known Apache Struts vulnerability (that Equifax simply forgot to patch) to steal the Social Security numbers of 147 million Americans.\n3. **Target (2013):** Hackers didn't attack Target directly. They hacked Target's *HVAC contractor*, stole their vendor login credentials, and used that access to pivot into Target's point-of-sale network, stealing 40 million credit cards.`
  },
  // 82. Hardware Hacking & Firmware Exploits
  {
    keys: ["hardware hacking", "soldering exploit", "jtag", "uart", "extract firmware", "iot hacking", "logic analyzer", "chip off forensics"],
    ans: `Hardware Hackers bypass software entirely by attacking the physical circuitry:\n\n1. **JTAG / UART:** Secret diagnostic ports left on the circuit board by the manufacturer. Hackers solder wires to these pads to get a direct root-level terminal into the device, bypassing all passwords.\n2. **Firmware Extraction:** Using a logic analyzer or "chip-off" technique, an attacker physically removes the memory chip from a smart lock or router to download and reverse-engineer the raw firmware code looking for hardcoded "backdoor" passwords.`
  },
  // 83. Advanced Network Defense (Deception Tech)
  {
    keys: ["cyber deception", "honeypot", "honeytoken", "canary token", "active defense", "trap hackers", "fake database"],
    ans: `Deception Technology changes the game by setting traps *inside* the network:\n\n1. **Honeytokens:** Fake data (like a fake AWS API key or a fake "Master_Passwords.docx" file) planted on an employee's laptop. If a hacker steals it and attempts to use the key, it instantly triggers a silent high-priority alarm to the SOC.\n2. **Honeypots/Honeynets:** Entire fake, vulnerable servers spun up to mimic the real corporate network. When an attacker breaches the Honeynet, they waste hours attacking fake systems while the Blue Team records their every move.`
  },
  // 84. The Cybersecurity Career Path (Soft Skills)
  {
    keys: ["cybersecurity soft skills", "burnout in security", "report writing", "how to talk to executives", "imposter syndrome cyber", "how to be a good pentester"],
    ans: `Technical skills get you the job; Soft Skills get you promoted:\n\n1. **Report Writing:** As a Pentester, your final product isn't the hack itself; it's the professional PDF report you deliver to the client. You must clearly explain *how* to fix the vulnerability.\n2. **Executive Communication:** The CEO doesn't care about "Heap Overflows." You must translate technical flaws into **Business Risk** (e.g., "This flaw could cost us $5M in GDPR fines if exploited").\n3. **Managing Burnout:** Security never sleeps. Learning to unplug and manage the constant alert fatigue is critical for a long career in a SOC.`
  },
  // 85. Deep Web Forums & Threat Intel
  {
    keys: ["dark web forums", "exploit.in", "raidforums", "breachforums", "ransomware leak site", "initial access broker", "iab", "buying exploits"],
    ans: `How the Cybercriminal Underground operates:\n\n1. **Initial Access Brokers (IABs):** Specialized hackers who *only* do the hard work of breaking into corporate networks. Once inside, they don't deploy ransomware; instead, they sell that access on Dark Web forums to other criminal gangs.\n2. **Ransomware-as-a-Service (RaaS):** The gang that *writes* the advanced ransomware software doesn't actually execute the attacks. They lease the software out to "Affiliates," taking a 20% cut of any paid ransoms.\n3. **Leak Sites:** If a victim refuses to pay the ransom to decrypt their files, the gang will publish the stolen data on Tor extortion blogs to force their hand.`
  }
];

function getApexResponse(msg) {
  const q = msg.toLowerCase();
  
  // Greeting checks
  if (/^(hi|hello|hey|greetings|sup|hola|good morning|good afternoon|good evening)/.test(q)) {
    return "Hello! I'm the APEX AI. I can answer hundreds of questions about malware, phishing, encryption, careers, WiFi safety, and more. What would you like to learn?";
  }
  if (q.includes("how are you")) {
    return "I am doing well, thank you! I am always ready to help you with your cybersecurity questions.";
  }
  if (q.includes("who are you") || q.includes("what are you") || q.includes("your name")) {
    return "I am APEX AI, a neural knowledge-base designed to educate users on cybersecurity threats and defensive strategies. Unlike standard bots, I tap into a specific cybersecurity database to provide actionable security intel.";
  }

  // Search the knowledge base for matching keywords
  // We rank matches by how many keywords hit, to find the most relevant answer
  let bestMatch = null;
  let highestScore = 0;

  for (const entry of apexKB) {
    let score = 0;
    for (const key of entry.keys) {
      if (q.includes(key)) {
        score++;
      }
    }
    // Boost score if keyword is an exact word match rather than just substring
    for (const key of entry.keys) {
      const regex = new RegExp("\\b" + key + "\\b", "i");
      if (regex.test(q)) score += 2;
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = entry.ans;
    }
  }

  if (bestMatch) return bestMatch;

  // Fallback response with intelligent context gathering
  return "That's an excellent question. My specific database might not have that exact phrase mapped, but here are some related topics you can ask me about:\n\n• Social Engineering & Scams\n• Malware & Endpoint Security\n• Passwords & 2FA Setup\n• Cryptography & VPNs\n• Cybersecurity Careers & Certifications\n• Web Vulnerabilities (XSS, SQLi)\n\nCould you try rephrasing your question using one of those terms?";
}
