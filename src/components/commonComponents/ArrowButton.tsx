import { useMemo } from "react";
import { ARROW_BUTTONS } from "../../constants";
import UpArrow from "../icons/UpArrow";

interface ArrowButtonProps {
    type: ARROW_BUTTONS;
    onClickHandeler: () => void;
    isDisabled: boolean;
    className?: string;
}

function ArrowButton(props: ArrowButtonProps) {
    const {type, onClickHandeler, isDisabled, className} = props;

    const ArrowIcon = useMemo(() => {
        switch(type){
            case ARROW_BUTTONS.UP:
                return <UpArrow className="w-4 h-4"/>;
            case ARROW_BUTTONS.DOWN:
                return <UpArrow className="w-4 h-4 rotate-180"/>;
            case ARROW_BUTTONS.LEFT:
                return <UpArrow className="w-4 h-4 rotate-270"/>;
            case ARROW_BUTTONS.RIGHT:
                return <UpArrow className="w-4 h-4 rotate-90"/>;
            default:
                return <UpArrow className="w-4 h-4"/>;
        }
    },[type]);

    return (
        <button
        onClick={onClickHandeler}
        disabled={isDisabled}
        className={`rounded-full bg-neutral-100 p-2 active:bg-darkRed active:text-zinc-50 active:disabled:bg-neutral-100 active:disabled:text-black ${className}`}
        >
            {ArrowIcon}
        </button>
    )
    
    }
export default ArrowButton;



