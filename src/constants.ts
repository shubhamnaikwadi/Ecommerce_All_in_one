export const PUBLIC_IMAGE_PATHS = {
  loginSideImage: "/images/loginsideimage.png",
  defaultProductImage: "/images/defaultproduct.png",
  aboutSideImage: "/images/aboutsideimage.png",
  bannerProductImage: "/images/bannerproduct.png",
} as const;

export enum CARD_CONTAINER_OPTIONS {
  CAROUSEL,
  RIGHT_BUTTON,
  BOTTOM_BUTTON,
}

export enum ARROW_BUTTONS {
  UP,
  RIGHT,
  DOWN, 
  LEFT
}

export enum BUTTON_TYPES {
  noBackgroundAndBorder,
  primaryButton,
  secondaryButton,
}

export enum SUPPORTED_LANGUAGES {
  english = "en",
  hindi = "hn"
}

export interface COMPANY_GURANTEE {
  id: string | number,
  icon: React.ReactElement;
  headingKey: string;
  descriptionKey: string;
}

export enum ROUTE_PATHS {
  products = "/products",
  product = "/product",
  productSearch = "/product-search",
  login = "/login",
  signup = "/signup",
  cart = "/cart",
  checkout = "/checkout",
  paymentFeedback = "/payment-feedback",
  manageAccount = "/manage-account",
  orders = "/orders",
  orderDetail = "/order",
  resetForgottenPassword = "/forgot-password/:token",
  pageNotFound = "/page-not-found",
  about = "/about"
}

export enum BREAKPOINTS {
  "sm" = "640px",
  "md" = "768px",
  "lg" = "1024px",
  "xl" = "1280px",
  "2xl" = "1536px",
}

export enum TOAST_MESSAGE_TYPES {
  success = "SUCCESS",
  error = "ERROR"
}

export interface NavigationOption {
  id: string | number;
  textKey: string;
  icon?: React.ReactElement;
  navigateTo: string;
  customComponent?: React.ReactElement
}

export interface DrawerOption  {
  id: string | number;
  textKey: string;
  icon?: React.ReactElement;
}

export interface LoginFormFields {
  email: string;
  password: string;
}

export interface ChangePasswordFields {
  currentPassword: string,
  newPassword: string,
  confirmNewPassword: string
}

export interface ForgotPasswordFields {
  email: string,
}

export interface ResetForgottenPasswordFields {
  newPassword: string,
  confirmNewPassword: string
}

export interface LoginFormFields {
  email: string;
  password: string;
}

export const REGEX_PATTERNS = {
  emailPattern : /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
  numberPattern: /^[0-9]*$/,
  countryCodePattern: /^\+[0-9]{1,3}$/,
  phoneNumberPattern: /^[0-9]{10}$/
}

export enum LinkTypes {
  default,
  red
}
export interface ForgotPasswordFields {
  email: string
}

export interface SignupFormFields {
  email: string,
  password: string,
  username: string,
  confirmPassword: string,
  role: string,
}

export interface DropdownItem {
  id?: string | number;
  textKey?: string;
  text?: string;
}

export enum DropdownTypes {
  noBorderDarkBg,
  borderedLightBg
}

export const MIN_USERNAME_LENGTH = 3;



export interface CategoryIcon  { [id: string]: React.ReactElement }
