import React from 'react'
import { createBrowserRouter } from 'react-router'
import Login from './Login'

const Body = () => {

  const routes = createBrowserRouter(
    [
      {
        path: "/",
        element: <Login />
      },
      {
        path: "/browse",
        element: <div>Browse</div>
      }
    ]
  )
  return (
    <div>Body</div>
  )
}

export default Body