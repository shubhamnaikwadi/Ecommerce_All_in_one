import { Component, type ErrorInfo, type ReactNode } from "react";
// import { logErrorToService } from "../utilityServices/errorLogger";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });

    // Log to console in dev
    console.error("Error Boundary Caught:", error, errorInfo);

    // Send to telemetry service
    // logErrorToService({
    //   type: "error-boundary",
    //   error,
    //   errorInfo,
    //   url: window.location.href,
    //   timestamp: new Date().toISOString(),
    // });

    // Custom error callback if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  private handleGoHome = () => {
    this.handleReset();
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "100vh",
              padding: "20px",
              fontFamily: "system-ui, -apple-system, sans-serif",
              backgroundColor: "#f8f9fa",
            }}
          >
            <div
              style={{
                maxWidth: "600px",
                textAlign: "center",
                backgroundColor: "white",
                padding: "40px",
                borderRadius: "8px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <h2 style={{ color: "#d32f2f", marginBottom: "16px" }}>
                Oops! Something went wrong
              </h2>
              <p style={{ color: "#666", marginBottom: "24px", lineHeight: 1.6 }}>
                We've logged this error and will investigate it. Please try again or return to the home page.
              </p>

              {import.meta.env.DEV && (
                <details
                  style={{
                    textAlign: "left",
                    marginBottom: "24px",
                    backgroundColor: "#f5f5f5",
                    padding: "12px",
                    borderRadius: "4px",
                    border: "1px solid #ddd",
                  }}
                >
                  <summary
                    style={{
                      cursor: "pointer",
                      fontWeight: "bold",
                      color: "#333",
                      userSelect: "none",
                    }}
                  >
                    Error Details (development only)
                  </summary>
                  <pre
                    style={{
                      marginTop: "12px",
                      backgroundColor: "#fff",
                      padding: "12px",
                      overflowX: "auto",
                      fontSize: "12px",
                      color: "#d32f2f",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                    }}
                  >
                    {`Error: ${this.state.error?.toString()}\n\nComponent Stack:\n${this.state.errorInfo?.componentStack || "N/A"}`}
                  </pre>
                </details>
              )}

              <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
                <button
                  onClick={this.handleReset}
                  style={{
                    padding: "10px 24px",
                    backgroundColor: "#1976d2",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "500",
                    transition: "background-color 0.2s",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.backgroundColor = "#1565c0")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.backgroundColor = "#1976d2")
                  }
                >
                  Try Again
                </button>
                <button
                  onClick={this.handleGoHome}
                  style={{
                    padding: "10px 24px",
                    backgroundColor: "#388e3c",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "500",
                    transition: "background-color 0.2s",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.backgroundColor = "#2e7d32")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.backgroundColor = "#388e3c")
                  }
                >
                  Go Home
                </button>
              </div>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
