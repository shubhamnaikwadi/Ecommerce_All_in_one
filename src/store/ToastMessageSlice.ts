import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { TOAST_MESSAGE_TYPES } from "../constants";
import { store } from "./store";

interface ToastMessageSliceTypes {
    type: TOAST_MESSAGE_TYPES | null;
    message: string | null;
    timeoutId: ReturnType<typeof setTimeout> | null;
}

const initialState: ToastMessageSliceTypes = {
    type: null,
    message: null,
    timeoutId: null,
};

export const postMessageAction = createAsyncThunk(
  "toastMessageSlice/postMessage",
  (payload: { type: TOAST_MESSAGE_TYPES; message: string }, { dispatch }) => {
    const currentTimeoutId = store.getState().toastMessage.timeoutId;
    if (currentTimeoutId) {
      clearTimeout(currentTimeoutId);
    }
    const timeoutId = setTimeout(() => {
      dispatch(removeMessage());
    }, 5000);

    dispatch(addMessage({ ...payload, timeoutId }));

    return true;
  }
);

const ToastMessageSlice = createSlice({
    name:"toastMessageSlice",
    initialState,
     reducers: {
    addMessage(state, { payload }) {
      state.type = payload.type;
      state.message = payload.message;
      state.timeoutId = payload.timeoutId;
    },
    removeMessage(state) {
      if (state.timeoutId) {
        clearTimeout(state.timeoutId);
      }
      state.type = null;
      state.message = null;
      state.timeoutId = null;
    },
  },
})


export const { addMessage, removeMessage } = ToastMessageSlice.actions;
export default ToastMessageSlice; 


// ChatGPT said:

// Perfect 👏 — let’s break down your postMessageAction line by line so you truly understand what’s happening.

// Here’s your code again for reference: 👇

// export const postMessageAction = createAsyncThunk(
//   "toastMessageSlice/postMessage",
//   (payload: { type: TOAST_MESSAGE_TYPES; message: string }, { dispatch }) => {
//     const currentTimeoutId = store.getState().toastMessage.timeoutId;
//     if (currentTimeoutId) {
//       clearTimeout(currentTimeoutId);
//     }
//     const timeoutId = setTimeout(() => {
//       dispatch(removeMessage());
//     }, 5000);

//     dispatch(addMessage({ ...payload, timeoutId }));

//     return true;
//   }
// );

// 🧩 Step-by-step explanation
// 1️⃣
// export const postMessageAction = createAsyncThunk(


// 👉 createAsyncThunk is a Redux Toolkit function that lets you define an async or side-effect action (something that might use timers, APIs, etc.).
// It automatically handles dispatching actions and integrates with slices.

// So here, we’re creating an async action called postMessageAction.

// 2️⃣
// "toastMessageSlice/postMessage",


// 👉 This is the action type string.
// It’s just an identifier. Redux uses it to know which action is running.

// Here it means:

// “This action belongs to the toastMessageSlice and is about posting a message.”

// 3️⃣
// (payload: { type: TOAST_MESSAGE_TYPES; message: string }, { dispatch }) => {


// 👉 This is the payload creator function, which is the core logic of your thunk.

// payload → the input you pass when you dispatch this thunk, e.g.:

// dispatch(postMessageAction({ type: 'SUCCESS', message: 'Item saved!' }));


// { dispatch } → is an object provided by createAsyncThunk.
// It gives you access to Redux’s dispatch() so you can trigger other actions inside your thunk.

// 4️⃣
// const currentTimeoutId = store.getState().toastMessage.timeoutId;


// 👉 It gets the current timeout ID (if any) from the Redux store.
// This means:

// “Check if a toast message is already showing and has a timer running.”

// 5️⃣
// if (currentTimeoutId) {
//   clearTimeout(currentTimeoutId);
// }


// 👉 If a previous toast’s timer exists, it clears it.
// So the old “remove message” timer won’t fire after 5 seconds.
// That prevents overlapping timeouts when new toasts arrive quickly.

// 6️⃣
// const timeoutId = setTimeout(() => {
//   dispatch(removeMessage());
// }, 5000);


// 👉 Starts a new timer:

// After 5 seconds, it will dispatch removeMessage() to clear the toast.

// The timeoutId is saved so it can be cancelled later (if a new message arrives before 5 seconds).

// 7️⃣
// dispatch(addMessage({ ...payload, timeoutId }));


// 👉 Immediately dispatches an action to show the toast message in the UI.

// It spreads the payload (message + type).

// Also adds the timeoutId so the state remembers the timer for that toast.

// 8️⃣
// return true;


// 👉 The thunk returns true — it’s optional but acts as a simple success flag if you need to check in your component.

// ⚙️ In short
// Step	Purpose
// 1	Define an async thunk with a unique type
// 2	Accept payload + get dispatch
// 3	Check for an existing timeout
// 4	Cancel old timer if any
// 5	Set a new 5s timer to remove toast
// 6	Show the new message
// 7	Return success

// So, the whole idea:
// ➡️ When a new toast message is triggered, it replaces any existing one, shows it immediately, and ensures it auto-hides after 5 seconds — cleanly and safely.

// Would you like me to show how this thunk could be written without createAsyncThunk (using plain functions) so you see why the thunk approach is cleaner

// ChatGPT said:

// 🔥 Excellent question — and that’s exactly what separates beginner Redux from advanced Redux understanding.

// Let’s unpack this properly 👇

// 🧠 Why use createAsyncThunk instead of a normal async function?

// You can absolutely use a normal JavaScript async function and dispatch your reducers manually.
// However, Redux Toolkit’s createAsyncThunk gives you a lot of built-in advantages that solve common real-world problems.

// ⚙️ Let’s first see what both approaches look like:
// 🧩 Option 1: Using a normal async function
// export const postMessageAction = (payload) => (dispatch, getState) => {
//   const currentTimeoutId = getState().toastMessage.timeoutId;
//   if (currentTimeoutId) clearTimeout(currentTimeoutId);

//   const timeoutId = setTimeout(() => {
//     dispatch(removeMessage());
//   }, 5000);

//   dispatch(addMessage({ ...payload, timeoutId }));
// };


// ✅ This works perfectly fine — you can dispatch it like:

// dispatch(postMessageAction({ type: "SUCCESS", message: "Saved!" }));


// So why bother with createAsyncThunk?

// ⚡ createAsyncThunk adds structure, tracking, and error handling automatically

// Here’s what it does better 👇

// 1️⃣ Automatic action lifecycle

// When you use createAsyncThunk, Redux Toolkit automatically generates 3 actions:

// pending – before the async logic starts

// fulfilled – when it succeeds

// rejected – when it fails

// That means you can handle loading states and errors cleanly in your slice.

// Example:

// extraReducers: (builder) => {
//   builder
//     .addCase(postMessageAction.pending, (state) => {
//       state.loading = true;
//     })
//     .addCase(postMessageAction.fulfilled, (state) => {
//       state.loading = false;
//     })
//     .addCase(postMessageAction.rejected, (state, action) => {
//       state.loading = false;
//       state.error = action.error.message;
//     });
// }


// With a plain function, you’d have to manually dispatch loading and error actions.

// 2️⃣ Built-in error propagation

// If your async function throws an error, createAsyncThunk automatically captures it and dispatches a .rejected action.
// No need for manual try/catch everywhere.

// 3️⃣ TypeScript safety

// In TypeScript, createAsyncThunk gives you:

// Proper type inference for arguments and return values

// Strong typing for payload and error

// Auto-generated types for each lifecycle (pending, fulfilled, rejected)

// With plain async functions, you’d need to write all those types yourself.

// 4️⃣ Integration with dev tools

// When using Redux DevTools:

// You’ll see toastMessageSlice/postMessage/pending → fulfilled clearly.

// Each async call is traceable and grouped.

// That’s huge for debugging.

// 5️⃣ Consistency in large codebases

// In large teams, everyone using the same createAsyncThunk pattern makes the code:

// Predictable

// Easier to test

// Easier to debug

// Easier to reason about

// 6️⃣ You can still do side effects like timers

// As your code shows, createAsyncThunk doesn’t limit you —
// you can still use setTimeout, API calls, or custom logic inside it.

// ⚖️ In your specific case

// You could drop createAsyncThunk and just use a plain function because:

// You’re not fetching from an API

// There’s no async await

// It’s mostly synchronous logic (just a timer)

// But the developer who wrote this likely chose createAsyncThunk because:

// It keeps consistency with other async actions (like API calls)

// It ensures the same structure for all side effects

// It’s type-safe and testable

// ✅ TL;DR — When to use what:
// Situation	Use
// Simple synchronous dispatch	Normal function
// Side effects, timers, or API calls	createAsyncThunk
// You want built-in loading/error states	createAsyncThunk
// You want full type safety + cleaner code