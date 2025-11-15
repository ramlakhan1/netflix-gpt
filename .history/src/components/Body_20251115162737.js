import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Login from './Login'
import Browse from './Browse'
import ProtectedRoute from '../authProvider/ProtectedRoute'

const Body = () => {

  const routes = createBrowserRouter(
    [
      {
        path: "/",
        element: <Login />
      },
      {
        path: "/browse",
        element: <ProtectedRoute><Browse /></ProtectedRoute>
      }
    ]
  )
  return (
    <RouterProvider router={routes} />
  )
}

export default Body