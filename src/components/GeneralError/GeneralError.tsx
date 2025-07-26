import { ReactNode } from 'react';
import classNames from 'classnames';

type ErrorProps = {
  onRetryClicked: () => void;
  error: ReactNode;
};

export const GeneralError = ({ onRetryClicked, error }: ErrorProps) => (
  <div className='text-center p-8'>
    <div className='text-red-600 mb-4'>Error loading medal data</div>
    <div className='text-gray-600 mb-4'>{error}</div>
    <button
      onClick={onRetryClicked}
      className={classNames(
        'bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'
      )}
    >
      Retry
    </button>
  </div>
);
