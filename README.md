# Contact CRM – Angular Application

## 📘 Project Description

Contact CRM is a Single Page Application (SPA) built with Angular. It provides a simple yet structured interface to manage contacts, categories, and favorites. The application demonstrates modern Angular **standalone components**, clean architecture, dependency injection, custom validators, pipes, route guards, and local persistence.

The project aims to showcase:

* A modular and scalable folder structure.
* CRUD operations for contacts and categories.
* Reactive forms and custom form validation.
* Route navigation with guards.
* Persistent storage using the browser’s `localStorage`.

This repository is intended both as a learning resource and as a base structure for larger Angular applications.

---

## Technologies

* **Angular 17+ (Standalone Components)**
* **TypeScript**
* **HTML / CSS**
* **LocalStorage API** for lightweight persistence
* **ESBuild/Vite** (depending on Angular CLI version)

No backend is required — everything runs in the browser.

---

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd contact-crm
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

> **Note:** If you encounter issues with UUID generation, ensure that either the `uuid` package is installed or that the code uses `crypto.randomUUID()`.

---

## Run the Project

Start the development server:

```bash
npm start
```

or

```bash
gng serve
```

Then open your browser at:

```
http://localhost:4200
```

The application will reload automatically on file changes.

---

## Architecture & Design Choices

The project follows a **domain‑driven and scalable folder architecture** that separates reusable logic from feature-specific code.

### **1. Core Module** (`src/app/core/`)

Contains all application-wide services and global components.

* **components/**

  * `header` and `footer` components are displayed on every page.
  * They contain only layout and navigation logic.

* **services/**

  * `local-storage.service.ts`: wrapper around the browser’s `localStorage`.
  * `contact.service.ts`: CRUD operations for contacts.
  * `category.service.ts`: CRUD operations for categories.

These services are provided globally using Angular dependency injection.

---

### **2. Shared Module** (`src/app/shared/`)

Reusable utilities shared across the whole application.

* **validators/**

  * `phone.validator.ts`: custom validator applied to form phone fields.

* **pipes/**

  * `contact-filter.pipe.ts`: filters a contact list based on a search term.

* **guards/**

  * `category.guard.ts`: prevents navigation to non‑existent categories.

---

### **3. Feature Modules**

Each major feature has its own folder containing pages, components, and logic.

* `dashboard/` → summary cards (counts, recent contacts)
* `contacts/` → list, detail, form, edition
* `categories/` → list, detail, form
* `favorites/` → list of favorited contacts

Each feature uses Angular's **standalone components** with explicit imports to keep the architecture lightweight and modern.

---

### **4. App Root**

* `app.component` handles the global layout.
* `app-routing.module.ts` defines the navigation structure.
* `main.ts` bootstraps the application using `bootstrapApplication` and `provideRouter`.

---

### **5. Persistence Layer**

The application stores data directly in the browser using:

```
localStorage.setItem('contacts', JSON.stringify(...))
localStorage.getItem('contacts')
```

This avoids any backend requirement and makes the project self‑contained.

---

### **6. Coding Philosophy**

* Fully typed models (Contact, Category)
* Centralized services for business logic
* Reusable components and utilities
* Clean templates with minimal inline logic
* Separation of concerns for scalability

---

## Author

This project was created for educational purposes by Paulin Loïc Luhata.

Feel free to modify, extend, or reuse the architecture for your own Angular applications!
