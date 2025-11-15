import React from 'react'
import Header from './Header'
import { useAuth } from '../authProvider/AuthProvider';

const Browse = () => {
      const { user } = useAuth();
  return (
    <React.Fragment>
        <Header user={user} />
    </React.Fragment>
  )
}

export default Browse