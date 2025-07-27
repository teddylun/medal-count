import { render, screen } from '@testing-library/react';
import { Loading } from './Loading';

describe('Loading', () => {
  it('renders loading component with correct test id', () => {
    render(<Loading />);

    expect(screen.getByTestId('loading')).toBeInTheDocument();
  });
});
