import { Suspense } from 'react';
import MedalTable from '@/components/MedalTable/MedalTable';
import { Loading } from '@/components/Loading/Loading';

export default function Home() {
  return (
    <div className='min-h-screen bg-white'>
      <Suspense fallback={<Loading />}>
        <MedalTable />
      </Suspense>
    </div>
  );
}
