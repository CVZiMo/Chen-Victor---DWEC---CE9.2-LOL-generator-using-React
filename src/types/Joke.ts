// Defines the structure of a two-part joke received from JokeAPI.
export interface Joke {
    error: boolean;
    category: string;
    type: "twopart"; //only wants jokes with two parts
    setup: string; //first part of the joke
    delivery: string; //The answer of the joke

    flags: {
        nsfw: boolean;
        religious: boolean;
        political: boolean;
        racist: boolean;
        sexist: boolean;
        explicit: boolean;
    };

    id: number;
    safe: boolean;
    lang: string;
}