/**
 * Centralized error logging service
 * Integrates with Sentry (if available) and custom logging endpoint
 */

interface ErrorLog {
  type: "error-boundary" | "async-error" | "api-error" | "unknown";
  error: Error;
  errorInfo?: any;
  url: string;
  timestamp: string;
  userAgent?: string;
  userId?: string;
}

/**
 * Initialize error tracking (call once in app root, e.g., main.tsx)
 */
export function initializeErrorTracking() {
  // Optional: Initialize Sentry if available
  // import * as Sentry from "@sentry/react";
  // Sentry.init({
  //   dsn: import.meta.env.VITE_SENTRY_DSN,
  //   environment: import.meta.env.MODE,
  //   tracesSampleRate: 1.0,
  // });

  // Setup global unhandled promise rejection handler
  window.addEventListener("unhandledrejection", (event) => {
    console.error("Unhandled promise rejection:", event.reason);
    logErrorToService({
      type: "async-error",
      error: new Error(String(event.reason)),
      url: window.location.href,
      timestamp: new Date().toISOString(),
    });
  });

  // Setup global error handler
  window.addEventListener("error", (event) => {
    console.error("Global error:", event.error);
    logErrorToService({
      type: "unknown",
      error: event.error || new Error(event.message),
      url: window.location.href,
      timestamp: new Date().toISOString(),
    });
  });
}

/**
 * Log error to service (Sentry, custom API, etc.)
 */
export function logErrorToService(log: ErrorLog) {
  try {
    // Send to Sentry if available
    // const sentryWindow = window as any;
    // if (sentryWindow.__SENTRY__) {
    //   sentryWindow.__SENTRY__.captureException(log.error, {
    //     contexts: {
    //       errorLog: {
    //         type: log.type,
    //         url: log.url,
    //       },
    //     },
    //   });
    // }

    // Send to custom logging API (optional)
    // if (import.meta.env.VITE_API_BASE_URL) {
    //   fetch(`${import.meta.env.VITE_API_BASE_URL}/logs/errors`, {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({
    //       type: log.type,
    //       message: log.error.message,
    //       stack: log.error.stack,
    //       componentStack: log.errorInfo?.componentStack || null,
    //       url: log.url,
    //       timestamp: log.timestamp,
    //       userAgent: navigator.userAgent,
    //     }),
    //   }).catch((err) => {
    //     // silently fail if logging API is unavailable
    //     console.warn("Failed to send error log:", err);
    //   });
    // }

    // Always log to console in development
    if (import.meta.env.DEV) {
      console.error("[ErrorLogger]", log);
    }
  } catch (e) {
    console.error("Error in logErrorToService:", e);
  }
}

/**
 * Clear error state (useful for Redux dispatch on error)
 */
export function clearErrorState() {
  // Optionally clear any app-level error state in Redux or Context
  // dispatch(clearError());
}
