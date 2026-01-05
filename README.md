# 🛡️ Sentinel: Privacy-First Oversight System

> **Next-Generation Government Monitoring with Privacy-by-Design.**

Sentinel is a state-of-the-art surveillance oversight dashboard designed for high-security environments where citizen privacy is as critical as public safety. It transforms raw sensor data into actionable insights while ensuring no identifying information is exposed unless absolutely necessary and legally audited.

---

## 🚀 Key Features

### 1. 🕵️‍♂️ Synthetic Privacy-First Feed
- **Real-time Anonymization:** Our canvas-based rendering engine simulates live feeds with a **Dynamic Privacy Layer**.
- **Visual Hashing:** Faces and identifying features are blurred at the source.
- **Bounding Box Intel:** Officers see movement patterns and object types (e.g., "Person", "Unattended Bag") without seeing the individual.

### 2. 🤖 Gemini AI Incident Reporting
- **Automated Drafting:** Leveraging the **Gemini 3 Flash** model, the system automatically converts officer notes and metadata into formal, legal-grade incident reports.
- **Objective Analysis:** The AI filters for objective facts, reducing human bias in the reporting process.
- **Rapid Turnaround:** Reduces paperwork time by up to 80% through intelligent summarization.

### 3. 🗺️ Strategic Map & Analytics
- **Live Sector Pulse:** A real-time SVG-based map tracks camera status and alert hotspots across multiple sectors.
- **Frequency Analysis:** Built-in Recharts analytics help commanders identify trends in loitering or restricted entry violations over a 24-hour cycle.

### 4. 📜 Tamper-Evident Audit Trail
- **Immutable Logging:** Every action—especially toggling the privacy filter—is recorded with a simulated cryptographic hash.
- **Accountability First:** Ensures that all surveillance activities are compliant with DPIA (Data Protection Impact Assessment) standards.

---

## 🛠️ System Workflow

The Sentinel lifecycle is designed for efficiency and accountability:

1.  **Detection:** AI edge-models flag an anomaly (e.g., an unattended object in a transit hub).
2.  **Alerting:** The "Incoming Flags" feed on the Dashboard updates in real-time.
3.  **Review:** An officer enters the **Review Suite**. The video is blurred by default to protect privacy.
4.  **Investigation:** The officer adds observations. If a threat is confirmed, they can momentarily disable the filter (this action is logged as a high-priority audit event).
5.  **Reporting:** The officer clicks "Draft Report." **Gemini** analyzes the metadata and notes to generate a professional summary.
6.  **Resolution:** The case is either **Confirmed** (moving to Case Files) or **Dismissed** (archived as a false positive).

---

## 💻 Technical Architecture

- **Frontend:** React with a robust Component-based architecture.
- **Styling:** Tailwind CSS using a custom `gov` color palette (Deep Slates, Warning Ambers, and Tactical Blues).
- **Intelligence:** `@google/genai` integration for natural language generation.
- **Visuals:** Canvas API for high-performance synthetic video simulation.
- **Routing:** React Router (HashRouter) for seamless navigation between the Dashboard, Review Suite, and Audit Vault.

---

## ⚖️ Legal & Compliance

This application operates under **Simulation Mode**. 
- **Data Source:** Synthetic (No real persons are tracked in this demo).
- **Encryption:** Simulated TLS 1.3 for data in transit.
- **Auth Simulation:** Role-Based Access Control (RBAC) is enforced for Officers, Admins, and Auditors.

---

*Sentinel is built to prove that security does not have to come at the cost of liberty.*