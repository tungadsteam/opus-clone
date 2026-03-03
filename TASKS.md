# Task List: Opus Clip Dashboard Clone

This project is broken down into tasks for the Coder. Implement them sequentially. For this project, we will create GitHub Issues for each task.

## Phase 1: Project Setup

### Task 1.1: Initialize Next.js Project & Dependencies
-   **GitHub Issue Title:** `feat: Initialize Next.js project and install dependencies`
-   **Description:**
    -   Use `create-next-app` to set up a new Next.js project with TypeScript and Tailwind CSS.
    -   Install necessary libraries: `zustand`, `lucide-react`, `clsx`, `tailwind-merge`.
    -   Configure Tailwind CSS according to the project's needs.
-   **Acceptance Criteria:** A clean Next.js project is running locally with all dependencies installed and configured.

## Phase 2: UI Component Implementation

### Task 2.1: Build Reusable UI Components
-   **GitHub Issue Title:** `feat(ui): Build core reusable UI components`
-   **Description:**
    -   Create the generic components in `src/app/components/ui/`.
    -   **`Button.jsx`**: A versatile button component with variants (primary, secondary, social).
    -   **`Input.jsx`**: A styled input field.
    -   **`Modal.jsx`**: A generic modal/dialog component structure.
-   **Acceptance Criteria:** These components are built, styled, and ready for use throughout the application.

## Phase 3: Layout and Auth Modal

### Task 3.1: Implement Static Layout
-   **GitHub Issue Title:** `feat(layout): Implement static header and notification banner`
-   **Description:**
    -   Build the `NotificationBanner.jsx`.
    -   Build the `Header.jsx` with the logo and placeholder buttons.
-   **Acceptance Criteria:** The top portion of the application is visually complete and responsive.

### Task 3.2: Implement Sign-Up Modal
-   **GitHub Issue Title:** `feat(auth): Implement Sign-Up Modal`
-   **Description:**
    -   Create the `SignUpModal.jsx` component based on the screenshot.
    -   Style all elements precisely: social login buttons, "Or" separator, email input form, and legal text.
    -   Use the `ui` components created in Phase 2.
-   **Acceptance Criteria:** The modal is pixel-perfect according to the screenshot.

### Task 3.3: Integrate Modal with Global State
-   **GitHub Issue Title:** `feat(state): Integrate Sign-Up Modal with Zustand store`
-   **Description:**
    -   Create the `useModalStore` with Zustand.
    -   Conditionally render the `SignUpModal` in the main layout based on the `isSignUpModalOpen` state.
    -   The modal should be open by default. Add a close button (even if not visible in the screenshot, for development) to test closing it.
-   **Acceptance Criteria:** The modal appears over the content and can be controlled via the global state.

## Phase 4: Dashboard Page (Background Content)

### Task 4.1: Implement Blurred Dashboard Background
-   **GitHub Issue Title:** `feat(dashboard): Implement blurred dashboard background`
-   **Description:**
    -   Create the static layout for the dashboard page that will appear blurred behind the modal.
    -   Build the `UrlInput.jsx` section.
    -   Build the `VideoGrid.jsx` and `VideoCard.jsx` with placeholder data.
    -   Apply a CSS `filter: blur()` to the main container of the dashboard page when the modal is open.
-   **Acceptance Criteria:** A static, non-interactive version of the dashboard is visible and blurred behind the authentication modal.
