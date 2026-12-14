import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';

const root = document.getElementById('root');

// Built pages already contain the full HTML, so React just attaches to it.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
