# Markdown Live Workspace

A full-stack, split-screen Markdown editor with real-time preview, built with **FastAPI** (Python) on the backend and **React + Vite** on the frontend. Write Markdown on the left, see a beautifully rendered preview on the right — save notes to a local SQLite database, manage multiple documents via a sidebar, and export any document as a `.md` file.

---

## ✨ Features

- **Live split-screen editor** — real-time Markdown rendering as you type
- **Document management** — sidebar with create, select, and delete
- **Persistent storage** — documents saved to SQLite via FastAPI REST API
- **Export** — download the current document as a `.md` file
- **Keyboard shortcut** — `Ctrl+S` / `Cmd+S` to save
- **Error handling** — inline error states for all API calls
- **Collapsible sidebar** — more screen real estate when you need it

---

## 🗂 Project Structure

```
markdown-workspace/
├── backend/
│   ├── main.py            # FastAPI app entry point
│   ├── database.py        # SQLAlchemy + SQLite setup
│   ├── models.py          # ORM model
│   ├── schemas.py         # Pydantic schemas
│   ├── crud.py            # CRUD helpers
│   ├── routers/
│   │   └── documents.py   # REST endpoints
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/client.js      # Axios API client
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Toolbar.jsx
│   │   │   ├── Editor.jsx
│   │   │   └── Preview.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── tailwind.config.js
│   └── package.json
├── LICENSE
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- Node.js 18+

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.  
Interactive docs: `http://localhost:8000/docs`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 📦 Open Source Libraries

### Backend

| Library | Version | License | Description |
|---|---|---|---|
| [FastAPI](https://fastapi.tiangolo.com/) | 0.110.0 | **MIT** | Modern, fast web framework for Python APIs |
| [Uvicorn](https://www.uvicorn.org/) | 0.29.0 | **BSD-3-Clause** | ASGI server for running FastAPI |
| [SQLAlchemy](https://www.sqlalchemy.org/) | 2.0.28 | **MIT** | Python SQL toolkit and ORM |
| [Pydantic](https://docs.pydantic.dev/) | 2.6.4 | **MIT** | Data validation using Python type annotations |

### Frontend

| Library | Version | License | Description |
|---|---|---|---|
| [React](https://react.dev/) | 18.x | **MIT** | UI component library |
| [Vite](https://vitejs.dev/) | 4.x | **MIT** | Fast frontend build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3.x | **MIT** | Utility-first CSS framework |
| [react-markdown](https://github.com/remarkjs/react-markdown) | 9.x | **MIT** | Render Markdown as React components |
| [remark-gfm](https://github.com/remarkjs/remark-gfm) | — | **MIT** | GitHub Flavored Markdown plugin for remark |
| [Axios](https://axios-http.com/) | 1.x | **MIT** | Promise-based HTTP client for the browser |
| [Lucide React](https://lucide.dev/) | latest | **ISC** | Beautiful & consistent icon library |

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.
