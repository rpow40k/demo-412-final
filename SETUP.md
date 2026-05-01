# Restaurant Reservation System - Setup Guide

This project consists of a PostgreSQL database, a Node.js/Express backend, and a React frontend.

## Prerequisites
- PostgreSQL installed and running.
- Node.js (v18+) and `pnpm` (or `npm`/`yarn`) installed.

## 1. Database Setup
1. Open your PostgreSQL client (psql, pgAdmin, etc.).
2. Create a new database:
   ```sql
   CREATE DATABASE restaurant_db;
   ```
3. Run the schema script:
   ```bash
   psql -d restaurant_db -f db/schema.sql
   ```
4. Run the seed script to populate initial data:
   ```bash
   psql -d restaurant_db -f db/seed.sql
   ```

## 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a `.env` file:
   ```env
   PORT=5000
   DATABASE_URL=postgres://your_username:your_password@localhost:5432/restaurant_db
   ```
3. Install dependencies:
   ```bash
   pnpm install
   ```
4. Start the server:
   ```bash
   pnpm start
   ```

## 3. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Start the development server:
   ```bash
   pnpm dev
   ```
4. Open your browser to `http://localhost:5173`.
