import React from 'react'
import AuthGuard from '../components/AuthGuard';

const Page = () => {
  return (
    <AuthGuard>
      <div>emails</div>
    </AuthGuard>
  );
}

export default Page