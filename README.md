# 🛡️ Cyber Pulse — Cybersecurity Intelligence Dashboard

**Cyber Pulse** is a cybersecurity news and threat intelligence dashboard that aggregates information from trusted cybersecurity industry sources using automated RSS collection.

It provides a centralized view of cybersecurity developments, including vulnerabilities, ransomware, malware, data breaches, threat actors, and security updates.

<p align="center">
  <a href="https://varunnshenoy.github.io/Cyber-Pulse/">
    <strong>🌐 Open Live Dashboard</strong>
  </a>
</p>

<p align="center">
  <img src="Images/SS_Dashboard.png" alt="Cyber Pulse Dashboard Screenshot" width="100%">
</p>

---

## 📌 Overview

Cyber Pulse is designed to help cybersecurity enthusiasts, students, and professionals stay informed about emerging threats and security developments.

The dashboard automatically collects, processes, categorizes, and displays cybersecurity news through a lightweight web interface.

### Key Features

- 📰 Aggregates cybersecurity news from trusted RSS sources.
- 🔍 Search articles by title and content.
- 🏷️ Categorizes articles into seven intelligence areas.
- 📊 Visualizes category distribution and article trends.
- 🎯 Supports filtering by date range, source, confidence, and category.
- 📈 Displays article statistics and trending topics.
- 🔄 Automatically updates news through GitHub Actions.
- 💾 Maintains a centralized JSON dataset.
- 📱 Responsive web dashboard.
- 📲 Installable Progressive Web App (PWA).
- 🌐 Offline access to cached application resources.
- 💾 Cached news data available as an offline fallback.

---

## 🌐 Intelligence Sources

Cyber Pulse monitors the following cybersecurity publishers:

| # | Source | Coverage | RSS Feed |
|---|---|---|---|
| 01 | **The Hacker News** | Cybersecurity news, vulnerabilities, attacks, and threat intelligence | [RSS ↗](https://feeds.feedburner.com/TheHackersNews) |
| 02 | **BleepingComputer** | Malware, ransomware, vulnerabilities, and security incidents | [RSS ↗](https://www.bleepingcomputer.com/feed/) |
| 03 | **Cisco Talos** | Threat research, malware analysis, and threat intelligence | [RSS ↗](https://blog.talosintelligence.com/rss/) |
| 04 | **Palo Alto Networks Unit 42** | Threat actor research, incident response, and malware investigations | [RSS ↗](https://unit42.paloaltonetworks.com/feed/) |
| 05 | **The DFIR Report** | Digital forensics, incident response, and attack investigations | [RSS ↗](https://thedfirreport.com/feed/) |
| 06 | **Zero Day Initiative (ZDI)** | Zero-day vulnerabilities, security advisories, and vulnerability research | [RSS ↗](https://www.zerodayinitiative.com/rss/published/) |
| 07 | **Krebs on Security** | Cybercrime investigations, data breaches, and security reporting | [RSS ↗](https://krebsonsecurity.com/feed/) |

---

## 📊 Intelligence Categories

Cyber Pulse organizes collected articles into seven categories.

| Intelligence Area | Primary Sources |
|---|---|
| Vulnerabilities | Zero Day Initiative, The Hacker News, BleepingComputer |
| Ransomware | BleepingComputer, The DFIR Report |
| Data Breaches | Krebs on Security, The Hacker News |
| Malware | Cisco Talos, Unit 42, BleepingComputer |
| Threat Actors | Unit 42, Cisco Talos, The DFIR Report |
| Security Updates | Zero Day Initiative, BleepingComputer |
| Other | Articles that do not match the defined categories |

*Sources can contribute to multiple intelligence categories.*

---

## ⚙️ RSS Collection Pipeline

Cyber Pulse uses Python to collect and process cybersecurity articles from configured RSS feeds.

### Data Collection Workflow

```text
          RSS NEWS SOURCES
                 │
                 ▼
           fetch_feeds.py
                 │
                 ▼
          Parse RSS Articles
                 │
                 ▼
          Filter Recent News
              (30 Days)
                 │
                 ▼
          Remove Duplicates
                 │
                 ▼
        Categorize Articles
                 │
                 ▼
        Assign Confidence
                 │
                 ▼
             feeds.json
                 │
                 ▼
       Cyber Pulse Dashboard
```

### Collection Features

- Automated RSS feed monitoring.
- 30-day article retention.
- Duplicate detection using article URLs.
- Keyword-based article categorization.
- Confidence classification.
- Centralized JSON data storage.
- Existing article updates and data merging.
- Atomic JSON file saving to protect collected data.
- Automated GitHub Actions execution.

---

## 🤖 Automated Updates

Cyber Pulse uses **GitHub Actions** to automate news collection and dashboard deployment.

### News Collection Schedule

The RSS collection workflow runs four times daily.

| UTC | Indian Standard Time (IST) |
|---|---|
| 02:30 | 08:00 |
| 08:30 | 14:00 |
| 14:30 | 20:00 |
| 20:30 | 02:00 (next day) |

### Deployment Workflow

The deployment workflow publishes the dashboard to GitHub Pages when relevant frontend or data changes are detected.

The process:

1. Collect cybersecurity news using `fetch_feeds.py`.
2. Update and save `feeds.json`.
3. Commit and push updated news data.
4. Trigger the dashboard deployment workflow.
5. Publish the updated dashboard through GitHub Pages.

---

## 📈 Collection Status

Cyber Pulse continuously collects and maintains cybersecurity articles from its configured RSS sources.

The collection pipeline:

- Monitors configured RSS feeds.
- Retains articles from the latest 30 days.
- Removes duplicate articles.
- Categorizes articles into seven intelligence categories.
- Assigns confidence levels based on keyword matching.
- Updates the centralized `feeds.json` dataset.
- Runs automatically through GitHub Actions four times daily.

The dashboard reads from the latest available `feeds.json` dataset.

*Article counts, category distributions, and confidence levels change as new articles are collected and older articles are removed.*

---

## 📱 Progressive Web App (PWA)

Cyber Pulse is available as a **Progressive Web App (PWA)**, allowing users to install the dashboard on supported desktop and mobile devices.

Once installed, Cyber Pulse can be accessed through a standalone application window without needing to open the website manually in a browser.

### PWA Features

- 📲 Install Cyber Pulse on supported desktop and mobile devices.
- 🖥️ Standalone application experience.
- 🌐 Offline access to cached application resources.
- 💾 Cached news data available as an offline fallback.
- 📡 Network-first news loading to retrieve the latest available articles.
- ⚡ Lightweight application experience without requiring a traditional app store installation.

### How to Install Cyber Pulse

#### 1. Windows / Desktop (Google Chrome or Microsoft Edge)

1. Open [Cyber Pulse](https://varunnshenoy.github.io/Cyber-Pulse/) in Chrome or Edge.
2. Look for the install icon in the browser address bar, or open the browser menu.
3. Select **Install Cyber Pulse** or **Install this site as an app**.
4. Confirm the installation.
5. Launch Cyber Pulse from your desktop, Start menu, or installed applications.

#### 2. Android (Google Chrome)

1. Open [Cyber Pulse](https://varunnshenoy.github.io/Cyber-Pulse/) in Chrome.
2. Tap the three-dot menu in the browser.
3. Select **Install app** or **Add to Home screen**.
4. Confirm the installation.
5. Launch Cyber Pulse from your home screen or app drawer.

#### 3. iPhone / iPad (Safari)

1. Open [Cyber Pulse](https://varunnshenoy.github.io/Cyber-Pulse/) in Safari.
2. Tap the **Share** button.
3. Select **Add to Home Screen**.
4. Confirm by tapping **Add**.
5. Launch Cyber Pulse from your home screen.

**Important:**
- PWA installation and service worker functionality require a secure HTTPS connection or localhost during development.
- Cyber Pulse is hosted on GitHub Pages, which provides HTTPS.
- On iPhone and iPad, use Safari to install Cyber Pulse through Add to Home Screen.
- Installation options may vary depending on the browser and operating system version.

### Offline Support

The PWA uses browser caching to support access to previously cached application resources.

Previously cached news data may also be available when an internet connection is unavailable.

An active internet connection is required to retrieve newly published cybersecurity articles.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Python | RSS collection and data processing |
| Feedparser | RSS feed parsing |
| HTML5 | Dashboard structure |
| CSS3 | Dashboard styling and responsive layout |
| JavaScript | Dashboard functionality and visualization |
| JSON | Centralized article storage |
| Web App Manifest | PWA configuration and installation |
| Service Worker | Application caching and offline support |
| Git & GitHub | Version control and project hosting |
| GitHub Actions | Automated collection and deployment |
| GitHub Pages | Dashboard hosting |

---

## 📂 Project Structure

```text
Cyber-Pulse/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── manifest.webmanifest
│   ├── sw.js
│   ├── pwa.js
│   ├── offline.html
│   │
│   └── icons/
│       ├── icon-192.png
│       ├── icon-512.png
│       ├── icon-maskable-512.png
│       ├── apple-touch-icon.png
│       └── favicon-32.png
│
├── Images/
│   └── SS_Dashboard.png
│
├── .github/
│   └── workflows/
│       ├── update-feeds.yml
│       └── deploy-pages.yml
│
├── fetch_feeds.py
├── test_rss.py
├── feeds.json
├── requirements.txt
├── LICENSE
└── README.md
```

---

## 🚀 Running Locally

### 1. Clone the Repository

```bash
git clone https://github.com/VarunNShenoy/Cyber-Pulse.git
```

### 2. Navigate to the Project

```bash
cd Cyber-Pulse
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the RSS Collector

```bash
python fetch_feeds.py
```

### 5. Start the Local Web Server

```bash
python -m http.server 8000
```

### 6. Open the Dashboard

Visit:

```text
http://localhost:8000/frontend/
```

---

## 🔮 Future Improvements

Potential enhancements for future development include:

- Improved article categorization accuracy.
- Enhanced threat intelligence filtering.
- More detailed source analytics.
- Additional cybersecurity intelligence sources.
- Further improvements to offline accessibility and PWA functionality.

---

## ⚠️ Disclaimer

Cyber Pulse collects publicly available cybersecurity news through third-party RSS feeds.

All original articles and their content remain the property of their respective publishers. Cyber Pulse provides links to original publications for informational and educational purposes.

This is an independent learning project and is not affiliated with, endorsed by, or sponsored by any of the listed organizations.

---

<p align="center">
  <strong>🛡️ Stay Informed. Stay Ahead of Cyber Threats.</strong>
</p>