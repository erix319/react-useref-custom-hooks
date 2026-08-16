import { useFetch } from './hooks/useFetch';

export default function App() {
	const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

	return (
		<div className='app-container'>
			<h1>📦 Fetched Data</h1>
			{loading && (
				<div className='loading-container'>
					<div className='loading-spinner'></div>
					<div className='loading-text'>Loading amazing content...</div>
				</div>
			)}
			{error && (
				<div className='error-container'>
					<p className='error-message'>⚠️ {error}</p>
				</div>
			)}
			{data && (
				<div className='data-grid'>
					{data.slice(0, 12).map((item) => (
						<div
							key={item.id}
							className='card'
						>
							<h3>{item.title}</h3>
							<p>{item.body.substring(0, 100)}...</p>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
