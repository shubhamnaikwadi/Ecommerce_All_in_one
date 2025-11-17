import { useEffect, useState } from "react";
import type { BREAKPOINTS } from "../constants";
import { useAppSelector } from "../store/store";

const useBreakpointCheck = (breakpoint: BREAKPOINTS) => {
    const currentBreakpoint = useAppSelector((state) => state.breakpoint.currentBreakpoint);
    const [isCurrentBreakpoint, setIsCurrentBreakpoint] = useState(false);

    useEffect(() => {
        const breakpointWidthInInt = parseInt(breakpoint);

        if (window.innerWidth >= breakpointWidthInInt) {
            setIsCurrentBreakpoint(true);
        } else {
            setIsCurrentBreakpoint(false);
        }
    }, [breakpoint, currentBreakpoint]);
    return isCurrentBreakpoint;

}

export default useBreakpointCheck;
