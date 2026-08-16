import { useState, useEffect } from 'react';

export const useFetch = (url) => {
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		async function fetchData(url) {
			try {
				const response = await fetch(url);

				if (!response.ok) {
					throw new Error(`Failed to fetch! ${response.statusText} - ${response.status}`);
				}

				const data = await response.json();

				setData(data);
			} catch (error) {
				setError(error.message);
			} finally {
				setLoading(false);
			}
		}
		fetchData(url);
	}, [url]);

	return { data, loading, error };
};
