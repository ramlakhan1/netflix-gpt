import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Login from './Login'
import Browse from './Browse'

const Body = () => {

  const routes = createBrowserRouter(
    [
      {
        path: "/",
        element: <Login />
      },
      {
        path: "/browse",
        element: <ProtectedRout<Browse />
      }
    ]
  )
  return (
    <RouterProvider router={routes} />
  )
}

export default Body