import React from 'react'
import { Outlet } from "react-router-dom"


function MainContainer() {
  return (
    <>
    <div>MainContainer</div>
    <Outlet />
    </>
  )
}

export default MainContainer