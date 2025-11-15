import React from 'react'
import { createBrowserRouter } from 'react-router'

const Body = () => {

  const routes = createBrowserRouter(
    [
      {
        path: "/",
      }
    ]
  )
  return (
    <div>Body</div>
  )
}

export default Body