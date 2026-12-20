import { Route, Routes } from 'react-router';
import HomeContent from './HomeContent';

export default function MainLayout({ children }) {
	return (
		<Routes>
			<Route path='/' element={<HomeContent />} />
		</Routes>
	);
}
