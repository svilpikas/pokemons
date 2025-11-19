# Pokemons Application

A React-based application built with TypeScript and Vite for browsing, searching, and filtering Pokémon. This project uses a custom Context API implementation for efficient state management and data caching.

## Features

*   **Pokémon Listing:** Browse a paginated list of Pokémon.
*   **Smart Caching:** Implements a caching strategy where basic info is loaded first, and detailed data is batched and fetched only when requested for the current view.
*   **Filtering:**
    *   **Search:** Real-time filtering by Pokémon name.
    *   **Type Filter:** Filter Pokémon by their specific elemental type (e.g., Fire, Water).
*   **Pagination:** Server-side friendly pagination logic handled within the client context.
*   **Responsive UI:** Built using `rsuite` and `styled-components`.

## Tech Stack

*   **Core:** [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/)
*   **Routing:** [React Router v7](https://reactrouter.com/)
*   **State Management:** React Context API (`PokemonsProvider`)
*   **HTTP Client:** [Axios](https://axios-http.com/)
*   **Styling:** [RSuite](https://rsuitejs.com/), [Styled Components](https://styled-components.com/)
*   **Code Quality:** ESLint, Prettier, TypeScript ESLint

## Installation

1.  **Clone the repository:**
    ```bash
    cd pokemons
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

## 🏃‍♂️ Running the Project

The following scripts are available in `package.json`:

| Script | Description |
| :--- | :--- |
| `npm run dev` | Starts the development server using Vite. |
| `npm run build` | Compiles the TypeScript code and builds the production bundle. |
| `npm run preview` | Locally previews the production build. |
| `npm run lint` | Runs ESLint to check for code quality issues. |
| `npm run format` | Formats the codebase using Prettier. |

### Data Management (`PokemonsContext`)

The application uses a centralized `PokemonsProvider` to manage data flow. Key implementation details include:

*   **Lazy Loading Details:** The application fetches a lightweight list of all Pokémon initially. Full details (sprites, stats) are only fetched for the specific items currently visible in the pagination slice to reduce network load.
*   **Batching:** Missing details for the current page are identified and fetched in batches.
*   **Filtering Logic:** Filtering by "Type" fetches specific lists from the API, while search text filtering is handled in-memory against the cached list.
