import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { useRouter, useSearchParams } from 'next/navigation';
import MedalTable from './MedalTable';
import { fetchMedals } from '@/services/medalService';
import '@testing-library/jest-dom';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
}));

jest.mock('@/services/medalService', () => ({
  fetchMedals: jest.fn(),
}));

jest.mock('../Flag/Flag', () => {
  return function MockFlag({ countryCode }: { countryCode: string }) {
    return <div data-testid={`flag-${countryCode}`}>Flag {countryCode}</div>;
  };
});

const mockRouter = {
  push: jest.fn(),
};

const createMockSearchParams = (getValue: string | null = null) => {
  const mockSearchParams = new URLSearchParams();
  if (getValue) {
    mockSearchParams.set('sort', getValue);
  }
  const mockGet = jest.fn(() => getValue);
  mockSearchParams.get = mockGet;
  return mockSearchParams;
};

const mockMedalData = [
  { code: 'USA', gold: 10, silver: 8, bronze: 7 },
  { code: 'CHN', gold: 9, silver: 7, bronze: 6 },
  { code: 'GBR', gold: 8, silver: 6, bronze: 5 },
  { code: 'GER', gold: 7, silver: 5, bronze: 4 },
  { code: 'FRA', gold: 6, silver: 4, bronze: 3 },
];

const mockFetchMedals = fetchMedals as jest.Mock;

describe('MedalTable', () => {
  beforeEach(() => {
    jest.resetAllMocks();
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (useSearchParams as jest.Mock).mockReturnValue(createMockSearchParams());
  });

  it('displays loading state initially', async () => {
    mockFetchMedals.mockImplementation(() => new Promise(() => {}));

    render(<MedalTable />);

    expect(screen.getByTestId('loading')).toBeInTheDocument();
  });

  it('displays error state when fetch fails', async () => {
    const errorMessage = 'Failed to fetch data';
    mockFetchMedals.mockRejectedValue(new Error(errorMessage));

    render(<MedalTable />);

    await waitFor(() => {
      expect(screen.getByText('Error loading medal data')).toBeInTheDocument();
      expect(screen.getByText('Failed to fetch data')).toBeInTheDocument();
    });
  });

  it('displays medal data correctly', async () => {
    mockFetchMedals.mockResolvedValue({ medals: mockMedalData });

    render(<MedalTable />);

    await waitFor(() => {
      expect(screen.getByText('MEDAL COUNT')).toBeInTheDocument();
    });

    // wait for data to be displayed
    await waitFor(() => {
      expect(screen.getByTestId('flag-USA')).toBeInTheDocument();
    });

    expect(screen.getByTestId('flag-CHN')).toBeInTheDocument();
    expect(screen.getByTestId('flag-GBR')).toBeInTheDocument();

    expect(screen.getByText('10')).toBeInTheDocument(); // gold
    expect(screen.getAllByText('8')).toHaveLength(2); // silver
    expect(screen.getAllByText('7')).toHaveLength(3); // bronze
    expect(screen.getByText('25')).toBeInTheDocument(); // total
  });

  it('sorts by gold medals by default', async () => {
    mockFetchMedals.mockResolvedValue({ medals: mockMedalData });

    render(<MedalTable />);

    await waitFor(() => {
      const rows = screen.getAllByTestId(/flag-/);
      expect(rows[0]).toHaveAttribute('data-testid', 'flag-USA');
      expect(rows[1]).toHaveAttribute('data-testid', 'flag-CHN');
    });
  });

  it('handles sorting by different medal types', async () => {
    (useSearchParams as jest.Mock).mockReturnValue(
      createMockSearchParams('silver')
    );
    mockFetchMedals.mockResolvedValue({ medals: mockMedalData });

    render(<MedalTable />);

    await waitFor(() => {
      expect(screen.getByText('MEDAL COUNT')).toBeInTheDocument();
    });

    const silverHeaders = screen.getAllByTitle('Silver');
    const silverHeaderTh = silverHeaders.find((el) => el.tagName === 'TH');
    fireEvent.click(silverHeaderTh!);

    expect(mockRouter.push).toHaveBeenCalledWith('?sort=silver');
  });

  it('handles sorting by total medals', async () => {
    mockFetchMedals.mockResolvedValue({ medals: mockMedalData });

    render(<MedalTable />);

    await waitFor(() => {
      expect(screen.getByText('MEDAL COUNT')).toBeInTheDocument();
    });

    const totalHeader = screen.getByTitle('Total');
    fireEvent.click(totalHeader);

    expect(mockRouter.push).toHaveBeenCalledWith('?sort=total');
  });

  it('removes sort parameter when sorting by gold', async () => {
    (useSearchParams as jest.Mock).mockReturnValue(
      createMockSearchParams('silver')
    );
    mockFetchMedals.mockResolvedValue({ medals: mockMedalData });

    render(<MedalTable />);

    await waitFor(() => {
      expect(screen.getByText('MEDAL COUNT')).toBeInTheDocument();
    });

    // Click on gold header
    const goldHeaders = screen.getAllByTitle('Gold');
    const goldHeaderTh = goldHeaders.find((el) => el.tagName === 'TH');
    fireEvent.click(goldHeaderTh!);

    expect(mockRouter.push).toHaveBeenCalledWith('?');
  });

  it('handles retry functionality', async () => {
    mockFetchMedals
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce({ medals: mockMedalData });

    render(<MedalTable />);

    await waitFor(() => {
      expect(screen.getByText('Error loading medal data')).toBeInTheDocument();
    });

    const retryButton = screen.getByText('Retry');
    fireEvent.click(retryButton);

    await waitFor(() => {
      expect(screen.getByText('MEDAL COUNT')).toBeInTheDocument();
    });

    expect(fetchMedals).toHaveBeenCalledTimes(2);
  });

  it('displays correct ranking numbers', async () => {
    mockFetchMedals.mockResolvedValue({ medals: mockMedalData });

    render(<MedalTable />);

    await waitFor(() => {
      expect(screen.getByText('MEDAL COUNT')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByTestId('flag-USA')).toBeInTheDocument();
    });

    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getAllByText('3')).toHaveLength(2);
  });

  it('highlights active sort column', async () => {
    (useSearchParams as jest.Mock).mockReturnValue(
      createMockSearchParams('silver')
    );
    mockFetchMedals.mockResolvedValue({ medals: mockMedalData });

    render(<MedalTable />);

    await waitFor(() => {
      expect(screen.getByText('MEDAL COUNT')).toBeInTheDocument();
    });

    await waitFor(() => {
      const silverHeaders = screen.getAllByTitle('Silver');
      const silverHeaderTh = silverHeaders.find((el) => el.tagName === 'TH');
      expect(silverHeaderTh).toHaveClass('active');
    });
  });
});
