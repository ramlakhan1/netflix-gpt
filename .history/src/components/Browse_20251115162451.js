import React from 'react'
import Header from './Header'

const Browse = () => {
      const { user } = useAuth();
  return (
    <React.Fragment>
        <Header user={""} />
    </React.Fragment>
  )
}

export default Browse