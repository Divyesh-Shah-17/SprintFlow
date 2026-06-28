# SprintFlow - Agile Task Tracker

SprintFlow is a high-performance, Jira-style Agile Task Tracker featuring a hybrid API architecture. It combines the strengths of REST/SignalR for real-time operations and GraphQL (via Hot Chocolate) for high-efficiency, data-dense reads.

---

## Technical Stack

### Backend
*   **Platform:** .NET 8.0
*   **Architecture:** Clean Architecture (Domain, Application, Infrastructure, WebApi)
*   **Persistence:** Entity Framework Core with SQLite
*   **API Layers:** REST controllers, SignalR (WebSockets board state sync), Hot Chocolate (GraphQL Query Server)
*   **Testing:** xUnit domain transition tests

### Frontend
*   **Framework:** Angular 17.3+ (Standalone Components, Routing)
*   **State Management:** Angular Signals
*   **Styling:** TailwindCSS v3 (Glassmorphic dark design)
*   **Libraries:** Apollo Angular Client (GraphQL), Microsoft SignalR Client, Angular CDK (Drag and Drop)

---

## Directory Structure

```text
SprintFlow/
├── backend/
│   ├── SprintFlow.sln
│   ├── SprintFlow.Domain/         # Entities, Enums, and State transition validators
│   ├── SprintFlow.Domain.Tests/   # xUnit unit tests verifying state transitions
│   ├── SprintFlow.Application/    # Use cases, interfaces, and service contracts
│   ├── SprintFlow.Infrastructure/ # EF Core DbContext, migrations, and repository implementations
│   └── SprintFlow.WebApi/         # Controllers, GraphQL Resolvers, SignalR Hubs, Program.cs
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── components/        # Kanban board, Backlog, Dashboard, Burndown chart, Activity stream
    │   │   ├── core/
    │   │   │   ├── models/        # TypeScript interfaces for entity mapping
    │   │   │   └── store/         # Signals-based BoardStateStore & SignalR bindings
    │   │   ├── app.component.ts   # Core Layout (Sidebar, Notifications, Header Sync indicator)
    │   │   ├── app.config.ts      # Injection configuration (Apollo Client, Router, Zone)
    │   │   └── app.routes.ts      # SPA standalone routing
    │   ├── styles.css             # TailwindCSS configurations and scrollbar resets
    │   └── main.ts
    ├── tailwind.config.js
    └── package.json
```

---

## Key Features

1.  **State-Constrained Kanban Board:** Drag and drop tasks with optimistic UI updates. Movements are validated sequentially (`ToDo` -> `InProgress` -> `Review` -> `Done`). If validation fails, the ticket is rolled back automatically.
2.  **Real-Time Collaborative Sync:** All ticket status changes, assignments, and creations are broadcasted instantly across active sessions using SignalR hubs.
3.  **Data-Dense Backlog:** Supports deep nested hierarchy rendering (Epics -> Stories -> Tasks/Bugs) fetched in a single, high-efficiency GraphQL query using Apollo Client.
4.  **SVG Burndown Chart:** Calculated on-the-fly from daily velocity records, plotting ideal burn velocity vs. actual remaining story points.
5.  **Activity Ticker Feed:** Captures live board updates and displays them in a rolling feed stream.

---

## Getting Started

### 1. Prerequisites
Ensure you have the following installed:
*   .NET 8.0 SDK
*   Node.js (v20+ recommended) and npm

---

### 2. Running the Backend

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Restore dependencies:
    ```bash
    dotnet restore
    ```
3.  Execute migrations and start the Web API (listens on `http://localhost:5200`):
    ```bash
    dotnet run --project SprintFlow.WebApi
    ```
    *   **GraphQL Endpoint:** Available at `http://localhost:5200/graphql` (Banana Cake Pop UI).
    *   **SignalR Hub:** Mapped to `http://localhost:5200/activityHub`.

To run backend tests:
```bash
dotnet test
```

---

### 3. Running the Frontend

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install --legacy-peer-deps
    ```
3.  Start the development server:
    ```bash
    npm start
    ```
4.  Open `http://localhost:4200` in your web browser.

---

## Strict Coding Guidelines
All code generated in this repository adheres to a **Strict No-Comments Policy** (no `//` or `/* */` comments). The codebase is structured to be self-documenting and readable.
