import GuranteeIcon from "../components/icons/GuranteeIcon";
import HeadphoneIcon from "../components/icons/HeadphoneIcon";
import TruckIcon from "../components/icons/TruckIcon";
import type { CategoryIcon, COMPANY_GURANTEE, DropdownItem, NavigationOption } from "../constants";

export const CATEGORY_ICONS : CategoryIcon = {};
export const DEFAULT_CURRENCY = "INR";

export const EXPLORE_PRODUCTS_COUNT = 8;
export const FEATURED_PRODUCTS_COUNT = 4;
export const RELATED_PRODUCTS_COUNT = 4;

export const COMPANY_GURANTEE_LIST: COMPANY_GURANTEE[] = [
  {
    id: 1,
    icon: <TruckIcon className="w-10 h-10 text-white" />,
    headingKey: "freeAndFastDelivery",
    descriptionKey: "freeDeliveryFor",
  },
  {
    id: 2,
    icon: <HeadphoneIcon className="w-10 h-10 text-white" />,
    headingKey: "247customerService",
    descriptionKey: "247customerServiceDescription",
  },
  {
    id: 3,
    icon: <GuranteeIcon className="w-10 h-10 text-white" />,
    headingKey: "guranteeHeading",
    descriptionKey: "guranteeDescription",
  },
];

export const DRAWER_ITEMS: Array<NavigationOption> = [
  {
    id: 1,
    textKey: "home",
    navigateTo: "/",
  },
  {
    id: 2,
    textKey: "about",
    navigateTo: "/about",
  },
  {
    id: 3,
    textKey: "login",
    navigateTo: "/login",
  },
];

export const getNavigationItemList = (isLoggedIn: boolean) => {
  const tempDrawerItems = [...DRAWER_ITEMS];
  // if (isLoggedIn) {
  //   tempDrawerItems.pop();
  //   tempDrawerItems.push({
  //     id: 4,
  //     textKey: "myAccount",
  //     navigateTo: "my-account",
  //     customComponent: <MyAccountOptionContainer />
  //   });
  // }
  return tempDrawerItems;
};

export const roleItems: Array<DropdownItem> = [
  { id: "ADMIN", text: "ADMIN" },
  { id: "USER", text: "USER" },
];
