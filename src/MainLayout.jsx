import { Route, Routes } from 'react-router';
import HomeContent from './HomeContent';
import TwoComps from './TwoComps';

export default function MainLayout({ children }) {
	return (
		<Routes>
			<Route path='/' element={<HomeContent />} />
			<Route path='/pdp' element={<TwoComps />} />
		</Routes>
	);
}
