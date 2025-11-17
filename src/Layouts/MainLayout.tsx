
import { Outlet, Link } from "react-router-dom";
import { useAppDispatch } from "../store/store";
import { useCallback, useEffect, useRef, useState } from "react";
import { getCurrentBreakpoint } from "../utilsFunction/breakpointsHelper";
import { updateBreakpoint } from "../store/BreakpointSlice";
import ToastMessage from "../components/commonComponents/ToastMessage";
import HeaderContainer from "../components/layout/header/container/HeaderContainer";

export default function MainLayout() {
  const dispatch = useAppDispatch();

  const [headerHeight, setHeaderHeight] = useState("0px");

  const headerContainerRef = useRef<HTMLDivElement>(null);

  const checkForBreakpointUpdates = useCallback(()=>{
        const breakpoint = getCurrentBreakpoint();
    if (breakpoint) {
      dispatch(updateBreakpoint(breakpoint));
    }
  },[dispatch]);

  useEffect(() => {
    checkForBreakpointUpdates();
    window.addEventListener("resize", checkForBreakpointUpdates);

    return () => {
      window.removeEventListener("resize", checkForBreakpointUpdates);
    };
  }, [checkForBreakpointUpdates])

  useEffect(()=>{
    setHeaderHeight(`${headerContainerRef.current?.clientHeight}px`);
  },[headerContainerRef])
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen justify-between">
      <ToastMessage />
      <div>
       <HeaderContainer ref={headerContainerRef} />
      {/* This renders the child page */}
      <main>
        <Outlet />
      </main>
    </div>
    </div>
  );
}


// ⚙️ What dispatch really is

// useAppDispatch() (or useDispatch()) returns the store’s dispatch function.

// That dispatch function is created once by Redux when the store is initialized.

// It never changes across renders.

// So, effectively, dispatch is stable and will not trigger re-creation of the useCallback function.

// 🧩 Then why include [dispatch] in dependencies?

// Because of React’s exhaustive-deps lint rule — it enforces including everything you reference inside a hook’s callback.

// Even though dispatch is stable, the linter doesn’t “know” that — so it warns you if you omit it.

// ✅ It’s safe and clean to include it.
// ❌ But omitting it will only give a lint warning — not a runtime bug.