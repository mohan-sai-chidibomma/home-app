import ReactDOM from 'react-dom/client';

import './index.css';
import { BrowserRouter } from 'react-router';
import MainLayout from './MainLayout';

const App = () => (
	<BrowserRouter>
		<MainLayout />
	</BrowserRouter>
);

const root = ReactDOM.createRoot(document.getElementById('app') as HTMLElement);

root.render(<App />);
