# TaskFlowSPA

A Single Page Application (SPA) developed with Vanilla JavaScript, Vite and JSON Server.

## Author

**Lyan Víctor Páez Arévalo**

---

## Project Purpose

This project demonstrates how a modern JavaScript SPA can:

- Manage application state.
- Consume REST APIs.
- Perform CRUD operations.
- Organize responsibilities through controllers, services, views and routing.
- Persist information between sessions.
- Handle asynchronous operations using async/await.

## Architecture

```text
client/
├── src/
│   ├── controllers/
│   ├── router/
│   ├── services/
│   ├── styles/
│   ├── views/
│   └── main.js
│
api/
├── database.json
```

### Controllers
Handle user interaction and application flow.

### Services
Centralize API communication and business logic.

### Views
Generate and render UI sections.

### Router
Provides SPA navigation without full page reloads.

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- Vite
- JSON Server
- SweetAlert2

## Installation

### API

```bash
cd api
npm install
npx json-server database.json
```

### Client

```bash
cd client
npm install
npm run dev
```

## Learning Objectives

This project demonstrates:

- DOM manipulation
- Event handling
- Form validation
- API consumption
- CRUD operations
- Async/Await
- Error handling
- SPA architecture

## License

Educational project.