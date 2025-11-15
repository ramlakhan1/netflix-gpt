import React from 'react'
import { createBrowserRouter } from 'react-router'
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
        element: <Browse />
      }
    ]
  )
  return (
    <div>Body</div>
  )
}

export default Body