# 🍔 Restaurant Analytics Dashboard — Full-Stack App

A minimal, functional analytics dashboard for restaurant order data using:

- **Backend**: Vanilla PHP (no frameworks)
- **Frontend**: React + Vite + Tailwind CSS
- **Database**: MySQL with mock data from `restaurants.json` and `orders.json`

> ✅ No frameworks. No caching. No fluff. Just working code.

---

## 📁 Project Structure
```
├── backend/ # PHP API server
│ ├── index.php # API router
│ ├── config.php # DB connection & helpers
│ ├── router.php # PHP built-in server router
│ └── api/ # API files
│ └── 
│
└── frontend/ # React frontend
├── src/
│ ├── components/ # UI components
│ └── services/ # API calls
├── public/
├── index.html
└── package.json
```


---

## 🔧 Prerequisites

Make sure you have:

- [PHP 8.0+](https://www.php.net/downloads) (for backend)
- [Node.js 18+](https://nodejs.org/) (for React frontend)
- [MySQL 5.7+](https://dev.mysql.com/downloads/mysql/) (with root access)
- A database named `restaurant_analytics_db`

> 💡 If you don’t have the database yet:
>
> ```bash
> mysql -u root -p
> CREATE DATABASE IF NOT EXISTS restaurant_analytics_db;
> ```

---

## 🚀 Step 1: Set Up the Database

### 1. Create Tables

Run this SQL in your MySQL client (`mysql -u root -p restaurant_analytics_db`):

```sql
CREATE TABLE `restaurants` (
  `id` INT NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `location` VARCHAR(255) DEFAULT NULL,
  `cuisine` VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `orders` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `restaurant_id` INT NOT NULL,
  `order_amount` DECIMAL(10, 2) NOT NULL,
  `order_time` DATETIME NOT NULL,
  PRIMARY KEY (`id`),
  KEY `restaurant_id_idx` (`restaurant_id`),
  CONSTRAINT `fk_orders_restaurant`
    FOREIGN KEY (`restaurant_id`)
    REFERENCES `restaurants` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 2. Import Mock Data
```bash
cd backend
php import-orders.php
```

## 🖥️ Step 2: Run the PHP Backend (Port 3000)

Start the PHP development server on port 3000:

```bash
cd backend
php -S localhost:3000 router.php
```

## ✅ Test the API

### Open in browser or curl:

- http://localhost:3000/api/restaurants — List all restaurants
- http://localhost:3000/api/trends?restaurant_id=102&start_date=2025-06-01&end_date=2025-06-30 — Daily trends for Sushi Bay
- http://localhost:3000/api/top-restaurants?start_date=2025-06-01&end_date=2025-06-30 — Top 3 restaurants by revenue

```
✅ All responses are JSON.
❗️ If you see 404, double-check you’re running router.php, not just php -S localhost:3000.
```

## 🌐 Step 3: Run the React Frontend

### In a new terminal window, from the project root:

```bash
cd restaurant-dashboard
npm install
npm run dev
```

### The frontend will start at:

- http://localhost:5173

## 🔄 API Endpoints Summary

| Method | Endpoint | Parameters | Response |
|--------|----------|------------|----------|
| `GET` | `/api/restaurants` | `search`, `sort`, `order` | Array of restaurants |
| `GET` | `/api/trends` | `restaurant_id`, `start_date`, `end_date` | Array of daily trend objects |
| `GET` | `/api/top-restaurants` | `start_date`, `end_date` | Top 3 restaurants by revenue |

## Import All Mock Data

### Run these commands after creating the database

```bash
php import_restaurants.php
php import_orders.php
```