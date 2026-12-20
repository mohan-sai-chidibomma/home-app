import Header from 'pdp/Header';
import { Link } from 'react-router';

export default function HomeContent() {
	return (
		<div>
			<h1>Home Content</h1>

			<Link to='/pdp'>Go to PDP</Link>
		</div>
	);
}
