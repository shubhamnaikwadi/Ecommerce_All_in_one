import { useState } from 'react'
import './App.css'
import AppRoutes from './routes/AppsRoutes'
import ErrorBoundary from './routes/📌 ErrorBoundary'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <ErrorBoundary  fallback={<h1>Something broke!</h1>}>

      <AppRoutes />
    </ErrorBoundary>
    </>
  )
}

export default App
