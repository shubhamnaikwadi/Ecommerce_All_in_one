import { useMemo, type ReactElement } from "react";
import { BUTTON_TYPES } from "../../constants";
import LoadingSpinner from "../icons/LoadingSpinner";

// interface Example {
//   fn(x: string): void;
//   fn(x: number): void;  // ✅ valid overload (works only with method syntax)
// }

// // ❌ Not valid:
// interface Example2 {
//   fn: (x: string) => void;
//   fn: (x: number) => void; // Error — duplicate identifier
// }

// const example: Example = {
//   fn(x: any) {
//     if (typeof x === "string") {
//       console.log("String version called:", x.toUpperCase());
//     } else {
//       console.log("Number version called:", x * 2);
//     }
//   },
// };

// example.fn("hello"); // ✅ Works — recognized as string overload
// example.fn(42);      // ✅ Works — recognized as number overload

// example.fn(true);    // ❌ Error — no overload matches this call


interface ButtonProps {
    onClickHandler: () => void;
    isDisabled?: boolean;
    className?: string;
    children: ReactElement;
    type?: "button" | "submit" | "reset"| undefined;
    isLoading?: boolean;
    buttonType?: BUTTON_TYPES;
}

const Button = (props: ButtonProps) => {
    const {
        onClickHandler,
        isDisabled,
        className,
        children,
        type = "button",
        isLoading = false,
        buttonType = BUTTON_TYPES.noBackgroundAndBorder
    } = props;

    const buttonStyles = useMemo(() => {
        switch (buttonType) {
            case BUTTON_TYPES.primaryButton:
                return "bg-darkRed text-zinc-50 rounded";
            case BUTTON_TYPES.secondaryButton:
                return "bg-white text-black font-poppinsMedium rounded border border-grey";
            default:
                return "";
        }
    }, [buttonType]);

    return (
        <button
        type={type}
        onClick={onClickHandler}
        disabled={isDisabled}
        className={`transition transform lg:hover:scale-105 active:scale-95 lg:active:scale-95 
      disabled:lg:hover:scale-100 disabled:active:scale-100 disabled:lg:active:scale-100 disabled:opacity-50 ${buttonStyles} ${className}`}>
            {!isLoading ? (children) : (<LoadingSpinner className="w-8 h-8 text-gray-200 fill-black" />)}
        </button>
    );
};

export default Button;

