import React from 'react'
import { createBrowserRouter } from 'react-router'

const Body = () => {

  const routes = createBrowserRouter(
    [
      {
        path: "/",
        element: <div>Home Page</div>
      }
    ]
  )
  return (
    <div>Body</div>
  )
}

export default Body