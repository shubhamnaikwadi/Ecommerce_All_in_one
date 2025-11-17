import { useCallback, useEffect, useRef, useState } from "react";
import type { DrawerOption, NavigationOption } from '../../../../constants';
import useOutsideClick from '../../../../hooks/useOutsideClick';
import HamburgerIcon from "../../../icons/HamburgerIcon";
import Drawer from "./Drawer";

interface HamburgerProps {
    headingText: string;
    navList?: Array<NavigationOption>
    optionsList?: Array<DrawerOption>
}



function Hamburger(props:HamburgerProps) {
    const { headingText, navList, optionsList } = props;
   const [isDrawerShown, setIsDrawerShown] = useState(false);

     const toggleDrawer = useCallback(() => {
    setIsDrawerShown((prev) => !prev);
  }, [setIsDrawerShown]);

  const hamburgerRef = useRef<HTMLDivElement>(null);
  const [clickedOutside] = useOutsideClick(hamburgerRef);
   useEffect(() => {
    if (!clickedOutside) {
      return;
    }
    setIsDrawerShown(false);
  }, [clickedOutside]);

  useEffect(() => {
    setIsDrawerShown(false);
  }, [location])


  return (
     <div ref={hamburgerRef}>
      <button onClick={toggleDrawer}>
        <HamburgerIcon className="w-5 h-5" />
      </button>
      <Drawer
        headingText={headingText}
        navList={navList}
        optionsList={optionsList}
        onDrawerCloseHandler={toggleDrawer}
        show={isDrawerShown}
      />
    </div>
  )
}

export default Hamburger
