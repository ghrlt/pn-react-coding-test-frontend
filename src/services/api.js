// api.js

const API_BASE_URL = '/api/movies';

export async function fetchMovies() {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
        throw new Error(`Failed to fetch movies: ${response.statusText}`);
    }
    return await response.json();
}

export async function addMovie(movieData) {
    const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(movieData),
    });
    if (!response.ok) {
        throw new Error(`Failed to add movie: ${response.statusText}`);
    }
    return await response.json();
}

export async function deleteMovie(id) {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        throw new Error(`Failed to delete movie: ${response.statusText}`);
    }
    // No return value
}