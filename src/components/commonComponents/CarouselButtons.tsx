import React, { use, useCallback, useEffect } from 'react'
import ArrowButton from './ArrowButton';
import { ARROW_BUTTONS } from '../../constants';

interface CarouselButtonsProps {
    scrollableElementRef: React.RefObject<HTMLDivElement | null>;
}

function CarouselButtons(props: CarouselButtonsProps) {
    const {scrollableElementRef} = props;

    const [isNextButtonDisabled, setIsNextButtonDisabled] = React.useState(false);
    const [isBackButtonDisabled, setIsBackButtonDisabled] = React.useState(true);

    const onNextButtonClick = () => {
        if(scrollableElementRef.current) {
            scrollableElementRef.current.scrollBy({left: 500, behavior: 'smooth'});
        }
    }

    const onBackButtonClick = () => {
        if(scrollableElementRef.current) {
            scrollableElementRef.current.scrollBy({left: -500, behavior: 'smooth'});
        }
    }

    const onElementScroll = useCallback(() => {
        if(scrollableElementRef.current) {
      const scrollWidth = scrollableElementRef.current.scrollWidth;
      const clientWidth = scrollableElementRef.current.clientWidth;
      const scrollLeft = Math.abs(scrollableElementRef.current.scrollLeft);

      if(scrollLeft ==0){
        setIsBackButtonDisabled(true);
        setIsNextButtonDisabled(false);
      } else if (scrollLeft + clientWidth >= scrollWidth) {
        setIsNextButtonDisabled(true);
        setIsBackButtonDisabled(false);
      } else {
        setIsNextButtonDisabled(false);
        setIsBackButtonDisabled(false);
      }

        }
    },[scrollableElementRef]);
    
    useEffect(() => {
    if (scrollableElementRef.current) {
        const scrollableElement = scrollableElementRef.current;
        scrollableElement.addEventListener('scroll', onElementScroll);

    }
    return () => {
        if (scrollableElementRef.current) {
            const scrollableElement = scrollableElementRef.current;
            scrollableElement.removeEventListener('scroll', onElementScroll);
        }
    };

    }, [onElementScroll, scrollableElementRef]);


  return (
    <div className={`flex justify-between`} dir='ltr'>
        <ArrowButton
        type={ARROW_BUTTONS.LEFT}
        onClickHandeler={onBackButtonClick}
        isDisabled={isBackButtonDisabled}
        className="mr-2"
        />
        <ArrowButton
        type={ARROW_BUTTONS.RIGHT}
        onClickHandeler={onNextButtonClick}
        isDisabled={isNextButtonDisabled}
        className="ml-2"
        />      
    </div>
  )
}

export default CarouselButtons
