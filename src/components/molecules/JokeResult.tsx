import type { Joke } from "../../types/Joke";
import Button from "../atoms/Button";

// Defines the properties received by JokeResult.
interface JokeResultProps {
    joke: Joke;
    punchline: string;
    gif: string;
    onReveal: () => void;
}

// Displays the joke setup and its punchline.
function JokeResult({ joke, punchline, gif, onReveal }: JokeResultProps) {

    return (
        <div id="result">

            {/* first part of the joke. */}
            <p id="setup-container">{joke.setup}</p>

            {/*reveal the punchline. */}
            <Button
                text="Reveal Punchline"
                onClick={onReveal}
            />

            {/*unchline and random GIF when available. */}
            {punchline !== "" && (
                <div className="punch-container">
                    <p>{punchline}</p>
                    <img src={gif} alt="LOL GIF" />
                </div>
            )}

        </div>
    );
}

export default JokeResult;
