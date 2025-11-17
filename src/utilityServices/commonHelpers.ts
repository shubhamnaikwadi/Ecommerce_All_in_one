import { SUPPORTED_LANGUAGES } from "../constants";
import { store } from "../store/store";

export const generateRandomNumber = (min: number, max: number): number => {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

export const formatAmount = (amount: number, currency: string): string => {
    return new Intl.NumberFormat('en-AE', {style: 'currency', currency: currency}).format(amount);
}


// Intl.NumberFormat is a built-in JavaScript internationalization API
// used to format numbers based on locale (language + region) and options (like currency, style, etc.).



// 🔥 Excellent observation, Shubham — this is exactly the kind of “why” question senior React devs ask.

// Let’s go step by step and make this 100% clear. 👇

// 🧩 The short answer

// You’re absolutely right — normally we use

// useAppSelector((state) => state.language.selectedLanguage)


// to get data from Redux.

// But in your example, the code is not inside a React component — it’s in a plain TypeScript utility file (like utils.ts).
// That’s the key reason why it uses store.getState() instead.

// ⚙️ The difference in context
// Method	Where it works	Why
// useAppSelector(...)	✅ Inside React components or custom hooks	It’s a React Hook — it depends on React’s render cycle and the Redux <Provider> context.
// store.getState()	✅ Anywhere (components, utils, services, APIs)	It directly reads from the Redux store object. No React required.
// 🧠 Example breakdown

// Here’s your utility:

// export const formatAmount = (amount: number, currency: string): string => {
//     const currentLanguage = store.getState().language.selectedLanguage;
//     ...
// }


// If you tried to do this instead:

// export const formatAmount = (amount: number, currency: string): string => {
//     const currentLanguage = useAppSelector((state) => state.language.selectedLanguage); // ❌
//     ...
// }


// You’d get an error like:

// Invalid hook call. Hooks can only be called inside React function components or custom hooks.


// That’s because Hooks (like useAppSelector) can only run during render inside a React function component — they can’t run in plain JS/TS functions, services, or files outside React.

// 🧩 Why store.getState() works here

// store.getState() is a synchronous method that simply returns the entire current Redux state.
// So you can safely use it:

// In utilities (utils.ts)

// In service files (api.ts)

// In middleware or custom logic files

// ✅ No React context required.
// ✅ No render cycle dependency.

// ⚡ When to use which
// Situation	Use
// Inside React component	useAppSelector((state) => state.language.selectedLanguage)
// Inside a custom hook	useAppSelector
// Inside utility function, service, or outside React	store.getState().language.selectedLanguage
// ⚠️ Important note

// There’s one small trade-off:

// useAppSelector automatically re-renders your component when the state changes.

// store.getState() just reads the current value once — it won’t react to updates.

// So in a utility like formatAmount, that’s fine — you just need the language at the time of the call.
// But in UI components, always use useAppSelector so your UI updates correctly.

// ✅ Summary
// Concept	useAppSelector	store.getState()
// Works in components	✅	✅
// Works outside React	❌	✅
// Subscribes to store updates	✅	❌
// Can be used in utils/services	❌	✅

// Would you like me to show you a short example comparing both — one in a React component using useAppSelector, and one in a utility file using store.getState() — to see exactly how they differ in behavior?

// You said:
// why useAppSelector can only be used inside react component
// ChatGPT said:

// Excellent question again, Shubham — this goes straight into how React hooks and Redux Toolkit’s integration with React actually work under the hood. ⚙️

// Let’s break this down deeply but clearly 👇

// 🧩 1. useAppSelector is just a typed wrapper around useSelector

// When you create:

// export const useAppSelector: TypedUseSelectorHook<ReduxRootState> = useSelector;


// You’re basically saying:

// “I want a type-safe version of useSelector that knows my store’s state shape.”

// So useAppSelector = useSelector (but with types added).

// ⚛️ 2. useSelector is a React Hook

// React Hooks (like useState, useEffect, useSelector, etc.) follow strict rules because of how React tracks components during rendering.

// Hooks are not normal functions — React uses an internal call order to know which hook belongs to which component instance.
// If you break that order, React can’t know which component’s state or context you mean.

// 🔒 React’s Rule of Hooks

// ❗ Hooks can only be called:

// Inside a React function component, or

// Inside another custom Hook.

// That’s it.
// No calling hooks:

// in regular JS functions

// in if or for blocks

// in utility files

// outside of React’s render flow

// 🧠 3. Why this restriction exists

// When React renders a component, it builds a call stack of hooks — it keeps an internal index of which hook corresponds to which variable.

// Example:

// function MyComponent() {
//   const count = useState(0);  // Hook #1
//   const theme = useContext(ThemeContext); // Hook #2
//   const data = useSelector(...); // Hook #3
// }


// React remembers:

// Hook 1 → state for count

// Hook 2 → context

// Hook 3 → subscription to Redux store

// If you called one of these hooks outside React, React’s internal system would be completely unaware of that call — there’d be no render cycle, no component identity, no subscription mechanism.

// That’s why React throws this famous error:

// Invalid hook call. Hooks can only be called inside of the body of a function component.

// ⚙️ 4. How Redux makes it worse (in a good way)

// useSelector (and your useAppSelector) depends on React’s Context API under the hood.
// That context is provided by the <Provider store={store}> in your root file.

// So if you try to call useAppSelector outside React (like in a utility file):

// There’s no Provider context available

// There’s no React render tree

// React cannot subscribe or re-render

// Hence → “Invalid hook call.”

// 🧩 5. So what’s different about store.getState()?

// Unlike useSelector, store.getState() talks directly to the Redux store object.
// It doesn’t need React, doesn’t care about context, and doesn’t trigger re-renders.

// So:

// store.getState()


// is like directly reading memory from Redux — no render, no context, no hook mechanism involved.

// That’s why it’s safe to use in:

// API helper functions

// Utility modules

// Middleware

// ✅ Summary
// Feature	useAppSelector	store.getState()
// Is a React Hook	✅ Yes	❌ No
// Requires React’s render cycle	✅	❌
// Needs Redux <Provider> context	✅	❌
// Subscribes to store updates automatically	✅	❌
// Can be used in plain JS/TS functions	❌	✅
// 🔧 In short:

// useAppSelector = “React-aware way to read state — triggers re-renders.”

// store.getState() = “Raw, direct snapshot of the store — no React involved.”

// Would you like me to show you a small demo (like 10 lines) that visually proves how useAppSelector re-renders on state change but store.getState() doesn’t?