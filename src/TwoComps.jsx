import React, { Suspense } from 'react';
import { Link } from 'react-router';
import ErrBoundary from './ErrBoundary';

const LazyHeader = React.lazy(() => import('pdp/Header'));

export default function TwoComps() {
	return (
		<div>
			<Link to='/'>Go back to Home</Link>
			<h1>TwoComps</h1>
			<ErrBoundary>
				<Suspense fallback={<div>Loading...</div>}>
					<LazyHeader />
				</Suspense>
			</ErrBoundary>
		</div>
	);
}
