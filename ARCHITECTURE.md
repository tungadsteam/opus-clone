# Architecture Design: Opus Clip Dashboard Clone

## 1. Technology Stack

-   **Framework:** **Next.js (App Router)** - Provides a modern, component-based architecture with performance optimizations suitable for a dynamic dashboard application.
-   **Styling:** **Tailwind CSS** - For rapid, utility-first UI development, ensuring consistency and maintainability. We will also adopt a `shadcn/ui`-like approach by creating our own reusable UI components.
-   **State Management:** **Zustand** - A lightweight, simple state management library for handling global state such as the authentication modal's visibility or user state.
-   **Icons:** **Lucide React** - For a clean and comprehensive set of SVG icons.

## 2. Project Structure

The project will follow a structured Next.js App Router convention:

```
/opus-clone
|-- /public/
|   |-- /icons/        # Static SVG or image icons if needed
|-- /src/
|   |-- /app/
|   |   |-- /components/
|   |   |   |-- /layout/
|   |   |   |   |-- Header.jsx
|   |   |   |   |-- NotificationBanner.jsx
|   |   |   |-- /dashboard/
|   |   |   |   |-- UrlInput.jsx
|   |   |   |   |-- VideoGrid.jsx
|   |   |   |   |-- VideoCard.jsx
|   |   |   |-- /auth/
|   |   |   |   |-- SignUpModal.jsx
|   |   |   |-- /ui/
|   |   |   |   |-- Button.jsx
|   |   |   |   |-- Input.jsx
|   |   |   |   |-- Modal.jsx
|   |   |-- layout.js
|   |   |-- page.js        # Main entry point for the dashboard
|   |   |-- globals.css
|-- tailwind.config.js
|-- next.config.mjs
|-- package.json
|-- ARCHITECTURE.md      # This file
|-- TASKS.md             # Detailed tasks for the Coder
```

## 3. Component Breakdown

-   **`NotificationBanner.jsx`**: A simple, full-width component at the top of the page. It is likely dismissible.
-   **`Header.jsx`**: Contains the logo on the left and navigation/auth buttons on the right.
-   **`UrlInput.jsx`**: The main call-to-action section on the dashboard for users to paste a URL.
-   **`VideoGrid.jsx`**: A container that lays out `VideoCard` components in a responsive grid.
-   **`VideoCard.jsx`**: Displays a single video thumbnail, title, and other metadata.
-   **`SignUpModal.jsx`**: A crucial component that overlays the entire dashboard. It will be controlled by a global state (Zustand store). It contains social sign-in buttons, an email form, and legal text, as detailed in the image analysis.
-   **`ui/` components**: These will be generic, reusable components styled with Tailwind CSS, inspired by `shadcn/ui`, to ensure consistency across the application.

## 4. State Management Plan

A Zustand store will be created to manage the visibility of the `SignUpModal`.

```javascript
// Example: src/stores/modalStore.js
import { create } from 'zustand';

const useModalStore = create((set) => ({
  isSignUpModalOpen: true, // Default to open as per the screenshot
  openSignUpModal: () => set({ isSignUpModalOpen: true }),
  closeSignUpModal: () => set({ isSignUpModalOpen: false }),
}));

export default useModalStore;
```

This store will be used in the root layout or page to conditionally render the modal.
