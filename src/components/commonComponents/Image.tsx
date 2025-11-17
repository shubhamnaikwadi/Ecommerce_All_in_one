import  { type SyntheticEvent } from 'react'

interface ImageProps {
    src: string;
    alt: string;
    backupImageSrc?: string;
    className?: string;
}

function Image(props: ImageProps) {
    const {src, alt, backupImageSrc="", className=""} = props;

    const imgLoadErrorHandler = (event: SyntheticEvent<HTMLImageElement, Event>) => {
        const target = event.currentTarget;
        target.onerror = null;
        target.src = backupImageSrc;
    }
  return (
     <img src={src} alt={alt} className={className} onError={imgLoadErrorHandler}  />
  )
}

export default Image

// Normally, in plain JavaScript, when you listen to an event, like this:

// document.querySelector('img').addEventListener('error', (event) => {
//   console.log(event); // <-- This is a native browser event
// });


// The event you get here is created by the browser itself — it’s called a native event.
// It comes directly from the browser’s event system (e.g., Chrome, Firefox).

// These events are not consistent across browsers — different browsers sometimes have small differences in how events behave.

// ⚛️ What is a React SyntheticEvent?

// React doesn’t use the browser’s native events directly.
// Instead, React creates its own version of events called SyntheticEvent — a wrapper around the browser’s event.

// Think of it like this analogy:

// SyntheticEvent is React’s wrapper around the browser’s native event.
// It makes event handling consistent across browsers.

// HTMLImageElement tells TypeScript that the event is from an <img> tag.

// The second type Event means it’s a standard DOM event (like onError, onLoad, etc.).

// So this just means:

// “This handler receives a React synthetic event triggered by an <img> element.”

// First, what the second Event type means

// In SyntheticEvent<T, E>,

// The first type (T) → the element type (like HTMLImageElement)

// The second type (E) → the underlying native event type (like MouseEvent, KeyboardEvent, or plain Event).

// So:

// SyntheticEvent<HTMLImageElement, Event>


// literally means:

// “A React synthetic event coming from an <img> element,
// whose underlying browser event is of type Event.”

// 🔸 If you remove it:

// If you just write:

// (event: SyntheticEvent<HTMLImageElement>)


// 👉 It still works perfectly fine in most cases, because Event is the default.
// TypeScript automatically assumes that the second type parameter is the generic base event (Event).

// So both lines below are basically equivalent:

// (event: SyntheticEvent<HTMLImageElement>)
// (event: SyntheticEvent<HTMLImageElement, Event>)


// They mean the same thing when you’re not using any special event type.

// 🔸 When it matters:

// It only becomes important when you’re handling specific event types like:

// onClick   → SyntheticEvent<HTMLButtonElement, MouseEvent>
// onChange  → SyntheticEvent<HTMLInputElement, ChangeEvent>
// onKeyDown → SyntheticEvent<HTMLInputElement, KeyboardEvent>
// onSubmit  → SyntheticEvent<HTMLFormElement, FormEvent>


// Then, specifying the second parameter gives TypeScript more precision and helps you with autocompletion and type safety.