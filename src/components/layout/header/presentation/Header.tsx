import { forwardRef, type ForwardedRef } from "react";
import { BREAKPOINTS, type NavigationOption } from "../../../../constants";
import { useTranslation } from "react-i18next";
import useBreakpointCheck from "../../../../hooks/useBeakpointCheck";
import Hamburger from "../components/Hamburger";
import Button from "../../../commonComponents/Button";
import CartIcon from "../../../icons/CartIcon";
import NavList from "../components/NavList";
import SearchInput from "../components/SearchInput";

interface HeaderProps {
  logoClickHandler(): void;
  navItemList: NavigationOption[];
//   itemsInCart: number;
  cartClickHandler(): void;
  searchHandler(inputText: string): void;
}

const Header = forwardRef(function Header(props: HeaderProps, ref: ForwardedRef<HTMLDivElement>){
  const {logoClickHandler, navItemList, cartClickHandler, searchHandler} = props;

  const { t } = useTranslation();
  console.log("navItemList===>",JSON.stringify(navItemList));
//   const isRTL = useAppSelector((state) => state.language.isRTL);
  const isLG = useBreakpointCheck(BREAKPOINTS.lg);

   if(!isLG){
    return (<header ref={ref}  className="fixed top-0 w-full z-10 bg-white">

        <div
          className={`flex items-center justify-between px-2 pb-4 mt-4 border-b-2 border-b-neutral-100`}
          dir={'ltr'}
        >
          <Hamburger
           headingText={t("companyName")}
           navList={navItemList}  
          />
          <SearchInput
            placeholder={t("searchProductsPlaceholder")}
            className="flex-1 mx-8"
            submitHandler={searchHandler}
          />

           <Button onClickHandler={cartClickHandler}>
            <CartIcon className="w-8 h-8 text-black" quantity={0} />
          </Button>
            

        </div>
    </header>
    )
   }
 return (
    <header ref={ref} className="fixed top-0 w-full z-10 bg-white">
      <div
        className={`flex justify-between items-center mt-4 px-10 pb-4 border-b-2 border-b-neutral-100 `}
        dir={'ltr'}
      >
        <button
          className={`font-semibold capitalize text-2xl tracking-wider text-black`} onClick={logoClickHandler}
        >
          {t("companyName")}
        </button>

        <NavList navList={navItemList} className="w-1/3" />

        <div className={`flex w-2/6`}>
          <SearchInput
            placeholder={t("searchProductsPlaceholder")}
            className={`w-full mr-2`}
            submitHandler={searchHandler}
          />
          <Button onClickHandler={cartClickHandler}>
            <CartIcon className="w-8 h-8 text-black" quantity={0} />
          </Button>
        </div>
      </div>
    </header>
  );

})
 export default Header