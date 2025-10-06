import React from 'react'
import AuthGuard from '../components/AuthGuard';

const Page = () => {
  return (
    <AuthGuard>
      <div>Certificates</div>
    </AuthGuard>
  );
}

export default Page