# User Manual - ReservaTable

Welcome to the ReservaTable management system. This guide will help you navigate the application and perform key database operations.

## 1. Dashboard (Reservations)
Upon logging in, you will see the **Reservations** tab. This view displays all current reservations in the system.

- **Viewing Reservations:** Each card shows the restaurant name, customer, date, time, and party size.
- **Updating Occasion:** Click the **"Update Occasion"** button on any reservation card to change the special occasion (e.g., changing from "Dinner" to "Anniversary"). This executes an `UPDATE` SQL query.

## 2. Restaurant Management
Switch to the **Restaurants** tab to view all registered dining establishments.

- **Viewing Details:** See the address, cuisine type, and operating hours for each restaurant.
- **Adding Tables (Demo):** Click **"Add Demo Tables"** to automatically insert 3 new tables into that restaurant's inventory. This executes an `INSERT` SQL query as per the project requirements.

## 3. Admin Demo (Bulk Operations)
The **Admin Demo** tab provides advanced tools for database maintenance.

- **Bulk Cancellation:** You can cancel all reservations for a specific date and restaurant. 
    1. Select the target Date.
    2. Select the Restaurant.
    3. Click **"Execute Delete Query"**.
- This demonstrates the `DELETE` functionality required for the final phase.

## 4. Navigation
Use the sidebar on the left to switch between the different management views. The interface is designed to be responsive and intuitive.

---
*Note: This application interacts directly with a PostgreSQL database to ensure data persistence and integrity.*
