import { BUTTON_TYPES, CARD_CONTAINER_OPTIONS } from "../../constants";
import React, { type RefObject } from "react";
import RectangleIcon from "../icons/RectangleIcon";
import CarouselButtons from "./CarouselButtons";
import Button from "./Button";

interface CardContainerProps {
    heading: string;
    subheading?: string;
    extraOptions?: CARD_CONTAINER_OPTIONS;
    children: React.ReactNode;
    carouselScrollableElementRef?: RefObject<HTMLDivElement | null>;
    extraOptionButtonText?: string;
    extraOptionButtonClickHandler?: () => void;
    isLoadingButton?: boolean;
}

const CardContainer = (props : CardContainerProps) => {
    const {
        heading,
        subheading,
        extraOptions,
        children,
        carouselScrollableElementRef,
        extraOptionButtonText,
        extraOptionButtonClickHandler,
        isLoadingButton = false
    } = props;
    console.log("Rendering CardContainer with heading:",JSON.stringify(extraOptionButtonText));
    return (
        <div className="flex flex-col">
            <div className={`flex justify-between`} dir={'ltr'}>
                <div className="flex flex-col">
                    <div className="text-darkRed flex items-center" dir="ltr">
                     <RectangleIcon className="w-4 h-10" rectClassName="w-4 h-10"/>
                       <span className={`font-semibold capitalize mr-2`}>{heading}</span>
                    </div>
                    {subheading && (
                        <div className="text-2xl font-semibold text-black mt-2 capitalize">
                            {subheading}
                        </div>
                    )}
                </div>

                <div>
                    {extraOptions === CARD_CONTAINER_OPTIONS.CAROUSEL && carouselScrollableElementRef && (
                        <CarouselButtons scrollableElementRef={carouselScrollableElementRef} />
                    )}

                    {extraOptions === CARD_CONTAINER_OPTIONS.RIGHT_BUTTON && extraOptionButtonText && extraOptionButtonClickHandler && (
                            <Button
                            onClickHandler={extraOptionButtonClickHandler}
                            isLoading={isLoadingButton}
                            buttonType={BUTTON_TYPES.primaryButton}
                            className="text-sm px-4 py-2 capitalize"
                            >
                               <span>
                                 {extraOptionButtonText}
                                </span>
                            </Button>
                                
                    )}
                </div>
            </div>
            {children}
            {extraOptions === CARD_CONTAINER_OPTIONS.BOTTOM_BUTTON && extraOptionButtonText && extraOptionButtonClickHandler && (
                <div className="self-center mt-8">
                    <Button
                    onClickHandler={extraOptionButtonClickHandler}
                    className="text-sm px-4 py-2 capitalize"
                    isLoading={isLoadingButton}
                    buttonType={BUTTON_TYPES.primaryButton}
                    >
                       <span>
                            {extraOptionButtonText}
                        </span>
                    </Button>
                    </div>
                )}

        </div>
    )

};
export default CardContainer;