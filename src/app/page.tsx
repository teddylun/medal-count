import { Suspense } from 'react';
import MedalTable from '@/components/MedalTable/MedalTable';

export default function Home() {
  return (
    <div className='min-h-screen bg-white'>
      <Suspense fallback={<div>Loading...</div>}>
        <MedalTable />
      </Suspense>
    </div>
  );
}
