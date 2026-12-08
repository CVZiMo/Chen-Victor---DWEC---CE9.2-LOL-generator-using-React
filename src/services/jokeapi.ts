import type { Joke } from "../types/Joke";

// API URL with filters to exclude inappropriate content.
const URL =
    "https://v2.jokeapi.dev/joke/Any?blacklistFlags=religious,political,racist,sexist,explicit&type=twopart";

// Fetches a random joke from JokeAPI.
export async function getJoke(): Promise<Joke> {

    // Send an HTTP request to the API.
    let response: Response;

    try {
        response = await fetch(URL);
    } catch {
        throw new Error("Could not reach the server. Check your connection.");
    }

    // Check if the server returned a successful response.
    if (!response.ok) {
        throw new Error(`Server error (${response.status})`);
    }

    // Convert the JSON response into a Joke object.
    const data: Joke = await response.json();

    if (data.error) {
        throw new Error("The API returned an error.");
    }

    return data;
}
