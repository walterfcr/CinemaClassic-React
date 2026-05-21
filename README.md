# 🎬 Cinema Classic React

A **real-time cinema booking system** built with React and Firebase.
A cinema booking system built with React and Firebase featuring **real-time seat synchronization, reservation timers, and conflict prevention**.

---

## 🚀 Live Demo

👉 https://cinema-classic-react.vercel.app/

**Try it yourself:**

* Open the app in two tabs and select the same seats → see real-time blocking
* Reserve seats and wait 5 minutes → they automatically expire
* Buy a ticket → check it in **My Tickets** with QR code

---

## 🧩 Core Features

### 🔥 Real-Time Seat Reservation

* Live seat availability using Firebase Firestore
* Temporary seat locking system (5-minute expiration)
* Conflict prevention using **transactions**
* Multi-user safe booking (no double booking)

---

## 🏗 Architecture Overview

The project is organized into separate layers to keep the code easier to maintain and scale:

* **Pages** → Route-level views (BuyTicket, MovieDetails, Login)
* **Components** → Reusable UI elements (Navbar, SeatSelectorModal)
* **Hooks** → Shared logic extracted into custom hooks (useSeatsReservation, useReservationTimer)
* **Services** → Firestore interactions and transactional logic
* **Utils** → Pure helper functions (date formatting, validation)
* **Context** → Global state management (authentication)

This separation ensures:
* Cleaner separation of responsibilities
* Easier maintenance and scaling
* Improved testability and reusability

### 🎟 Ticketing System

* QR code generated for each ticket
* Tickets stored per user in Firestore
* “My Tickets” dashboard
* Automatic classification:

  * **Upcoming**
  * **Starting Soon** (≤ 30 minutes)
  * **Past / History**

---

### ⏳ Smart Time Handling

* Real-time countdown timer for reservations
* Automatic seat release on expiration
* Disabled past showtimes
* Correct showtime handling using combined date and time values

---

### 🎨 Interface & User Experience

* Dark cinema-style theme
* Responsive layout
* Seat selection modal
* Visual feedback for reservation states
* “Starting Soon” badge for imminent showtimes

---

## 🧠 Technical Challenges Solved

### ⚡ Concurrency Control

Handled multiple users attempting to reserve the same seats using **Firestore transactions** to prevent users from reserving the same seats at the same time.

---

### ⏳ Reservation Expiration System

Implemented a temporary reservation system:

* Seats are locked for 5 minutes
* Automatically released if not purchased
* Prevents old reservations from blocking other users

---

### 🔄 Real-Time Synchronization

Used Firestore `onSnapshot` listeners to:

* Sync seat availability across users
* Update reservation timers in real time
* Reflect seat changes instantly between sessions

---

### 🧮 Time-Based Ticket Logic

Handled edge cases for same-day bookings:

* Combined **date + showtime** instead of only the date
* Correctly classified tickets as upcoming or past
* Added a “Starting Soon” state for movies starting within 30 minutes

---

### 🕒 Robust Timezone & Date Handling

Solved a timezone issue where same-day showtimes were sometimes marked as "past" because of browser UTC date parsing.

* **The Problem:** Dates formatted as `YYYY-MM-DD` can be interpreted as UTC by browsers. In timezones like GMT-6, a movie scheduled for "today" could appear as "yesterday", causing incorrect showtime filtering and listener behavior.

* **The Fix:** Updated the `isPastTime` utility and related modal logic to use local date constructors (`new Date(year, month, day)`) instead of relying on automatic ISO parsing.

* **Result:** Same-day showtimes are now handled correctly across different timezones, keeping reservations and real-time updates consistent.

---

### 🛠 Architecture Optimization: Dynamic Routing

Refactored multiple static pages into a reusable dynamic page system.

* Replaced 7 separate pages with a shared component template
* Reduced duplicated UI and routing logic
* Used configuration objects to manage:
  * Daily banners
  * Custom descriptions for themed days
  * Movie selection per route
* Used `useParams` to load content dynamically from the URL (e.g. `/semanal/lunes`)

---

## 🛠 Tech Stack

* **Frontend:** React
* **Backend / DB:** Firebase Firestore (real-time)
* **Authentication:** Firebase Auth
* **QR Generation:** qrcode library
* **Routing:** React Router
* **Styling:** Custom CSS (dark theme)
* **Hosting:** Vercel

---

## 📸 Key System Behaviors
**These animations show some of the main real-time features of the application:**

## ⭐ Highlight Feature

## ⚡ Real-Time Seat Synchronization

> Multiple users interacting with the same showtime.
> Seat reservations update instantly across sessions using Firestore listeners.

![Real-time](./assets/gifs/real-time-seat-lock.gif)


## ⏳ Reservation Expiration System

> Seats are temporarily locked and automatically released after the timer expires.
> This prevents inactive reservations from blocking other users.

![Timer](./assets/gifs/reservation-timer.gif)


## 🎟 Complete Booking Experience

> Full booking flow from seat selection to ticket confirmation and QR generation.

![Booking Flow](./assets/gifs/booking-flow.gif)

---

## 🧪 Testing

Implemented unit testing using Jest and React Testing Library.

### Tested Features
* Seat reservation hooks
* Reservation expiration timers
* Date and time utility functions
* Reservation state changes
* Timer countdown behavior
* Cleanup and subscription handling

### Testing Techniques
* Fake timers for countdown testing
* Firebase service mocking
* Hook testing with React Testing Library
* Timezone edge case validation

---

## 🚧 Future Improvements

* 💳 Payment integration (Stripe)
* 🔔 Notifications for upcoming movies
* ⚡ Performance optimizations (lazy loading, code splitting)
* 🎬 Enhanced animations and micro-interactions

---

## 💡 What This Project Demonstrates

* Real-time updates with Firebase Firestore
* Multi-user seat reservation handling
* Firestore transactions to prevent double booking
* Time-based reservation and expiration logic
* Handling timezone-related date edge cases
* State management across complex booking flows
* Reusable architecture using hooks, services, and utilities
* Real-time synchronization between multiple sessions
* Testing with Jest and React Testing Library
* UX design for interactive booking experiences

---

## ⚙️ Installation

```bash
git clone https://github.com/walterfcr/CinemaClassic-React.git
cd CinemaClassic-React
npm install
npm run dev
```

## 🔑 Environment Variables

Create a `.env` file in the root of the project and add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```



## 👨‍💻 Author

**Walter Fallas**
🌐 https://walterfallascr.com/
💻 https://github.com/walterfcr

---

## ⭐ Final Note

This project focuses on real-time seat reservations, synchronization between users, and time-based booking logic using React and Firebase.

## 📄 License

This project is for educational and portfolio purposes.



