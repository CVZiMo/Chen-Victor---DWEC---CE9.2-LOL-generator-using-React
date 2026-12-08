// Defines the properties that the Button component receives.
interface ButtonProps {
    text: string;
    onClick: () => void;
    disabled?: boolean;
}

// Reusable button component.
function Button({ text, onClick, disabled = false }: ButtonProps) {

    return (
        <button
            className="button"
            onClick={onClick}
            disabled={disabled}
        >
            {text}
        </button>
    );
}

export default Button;
