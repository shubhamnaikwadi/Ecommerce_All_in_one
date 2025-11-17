import React from 'react'
import { Outlet } from 'react-router-dom'

function MinimalLayout() {
  return (
    <div>
        <div>
            <Outlet />
        </div>

      
    </div>
  )
}

export default MinimalLayout
