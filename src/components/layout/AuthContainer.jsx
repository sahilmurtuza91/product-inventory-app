import React from 'react'
import { Outlet } from "react-router-dom"

function AuthContainer() {
  return (
    <>
    <div>AuthContainer</div>
    <Outlet />
    </>
  )
}

export default AuthContainer