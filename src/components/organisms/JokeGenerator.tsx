import { useState } from "react";

import type { Joke } from "../../types/Joke";
import { getJoke } from "../../services/jokeapi";

import Button from "../atoms/Button";
import JokeResult from "../molecules/JokeResult";

// Main component that manages the joke generator.
function JokeGenerator() {

    // Stores the current joke received from the API.
    const [joke, setJoke] = useState<Joke | null>(null);

    // Stores the revealed punchline.
    const [punchline, setPunchline] = useState<string>("");

    // Stores the selected GIF.
    const [gif, setGif] = useState<string>("");

    // Controls the loading state.
    const [loading, setLoading] = useState<boolean>(false);

    // Controls the error state.
    const [error, setError] = useState<boolean>(false);

    // Requests a new joke from the API.
    async function handleNewJoke(): Promise<void> {

        setLoading(true);
        setError(false);
        setJoke(null);
        setPunchline("");
        setGif("");

        try {

            // Get a new joke using the API service.
            const newJoke = await getJoke();

            // Save the joke in the component state.
            setJoke(newJoke);

        } catch (error) {

            // Show the error message if the request fails.
            console.error(error);
            setError(true);

        } finally {

            // Stop the loading state after the request.
            setLoading(false);
        }
    }

    // Reveals the punchline and selects a random GIF.
    function handleReveal(): void {

        if (joke !== null) {

            setPunchline(joke.delivery);

            // Generate a random number between 0 and 6.
            const randomNumber = Math.floor(Math.random() * 7);

            // Select a random GIF from the public/img folder.
            setGif(`${import.meta.env.BASE_URL}img/lol${randomNumber}.gif`);
        }
    }

    return (
        <div className="app">

            <h1>LOL Generator</h1>

            {/* Button to request a new joke. */}
            <Button
                text={loading ? "Loading..." : "Get Joke"}
                onClick={handleNewJoke}
                disabled={loading}
            />

            {/* Display the joke when one is available. */}
            {joke !== null && (
                <JokeResult
                    joke={joke}
                    punchline={punchline}
                    gif={gif}
                    onReveal={handleReveal}
                />
            )}

            {/* Display an error message if the API request fails. */}
            {error && (
                <div id="error">
                    <p>Something went wrong with the connection, it's no joke :(</p>

                    <img src={`${import.meta.env.BASE_URL}img/sad-pikachu.gif`} alt="Sad Pikachu"/>
                </div>
            )}

        </div>
    );
}

export default JokeGenerator;