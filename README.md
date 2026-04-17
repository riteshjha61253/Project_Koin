#  Tax Loss Harvesting Dashboard

---

##  Overview

This application allows users to:

* View **pre-harvest vs post-harvest capital gains**
* Select holdings to simulate **tax loss harvesting**
* Analyze **short-term (STCG)** and **long-term (LTCG)** gains/losses
* Understand **tax impact in real-time**

---

##  Features

###  Capital Gains Analysis

* Separate tracking of **STCG** and **LTCG**
* Real-time calculation of:

  * Profits
  * Losses
  * Net capital gains

###  Harvest Simulation

* Select/deselect holdings
* Instantly updates:

  * Effective gains
  * Tax savings

###  Harvest Impact Breakdown

* Profit Added
* Loss Harvested
* Net Impact visualization

###  Smart UI Highlights

* Clean dark fintech UI
* Color-coded:

  * 🟢 Profit
  * 🔴 Loss
* Interactive data table
* Tooltip for exact values

---

## 🛠️ Tech Stack

* **Frontend:** React + TypeScript
* **State Management:** Zustand
* **Styling:** Custom CSS (Dark Design System)
* **Build Tool:** Vite

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── cards/
│   ├── table/
│   └── common/
├── pages/
│   ├── Home.tsx
├── utils/
│   ├── calculations.ts
│
├── store/
│   └── useHarvestStore.ts
│
├── utils/
│   └── calculations.ts
│
├── services/
│   └── api.ts
│
└── types/
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/riteshjha61253/Project_Koin.git
cd tax-harvesting-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run locally

```bash
npm run dev
```

---

## 📈 How It Works

1. **Pre-Harvest State**

   * Displays existing capital gains (STCG + LTCG)

2. **User Selects Holdings**

   * Choose assets to simulate selling

3. **Post-Harvest Update**

   * Gains/losses are recalculated dynamically

4. **Tax Impact**

   * Shows reduction or increase in taxable gains

---

##  Key Concepts Used

* Tax Loss Harvesting
* Capital Gains Calculation
* Real-time UI updates

---



---

## 👨‍💻 Author

**Ritesh Jha**