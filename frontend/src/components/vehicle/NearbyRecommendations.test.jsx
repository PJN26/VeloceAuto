import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import NearbyRecommendations from './NearbyRecommendations';
import api from '../../services/api';

vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
  },
}));

describe('NearbyRecommendations Component', () => {
  const mockVehicleId = '6a678257a49aa742a263e4d3';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should not display anything and not fetch recommendations if vehicle is in stock', () => {
    const { container } = render(
      <NearbyRecommendations vehicleId={mockVehicleId} vehicleQuantity={2} />
    );

    expect(api.get).not.toHaveBeenCalled();
    expect(container.firstChild).toBeNull();
  });

  it('should show loading skeletons when fetching recommendations for out-of-stock vehicle', async () => {
    // API call remains pending
    api.get.mockReturnValue(new Promise(() => {}));

    render(<NearbyRecommendations vehicleId={mockVehicleId} vehicleQuantity={0} />);

    expect(api.get).toHaveBeenCalledWith(`/vehicles/${mockVehicleId}/nearby`);
    expect(screen.getByTestId('skeleton-loader')).toBeInTheDocument();
  });

  it('should display same vehicle and similar vehicle recommendations sorted and separated', async () => {
    const mockRecommendations = {
      success: true,
      data: {
        sameCars: [
          {
            vehicle: {
              _id: '1',
              make: 'Ford',
              model: 'Explorer',
              category: 'SUV',
              price: 40000,
              image: 'ford.jpg',
            },
            dealership: {
              name: 'Ford Dearborn',
              address: '200 Michigan Ave',
              city: 'Dearborn',
              phone: '313-555-0202',
            },
            distance: 11.23,
          },
        ],
        similarCars: [
          {
            vehicle: {
              _id: '2',
              make: 'Jeep',
              model: 'Grand Cherokee',
              category: 'SUV',
              price: 42000,
              image: 'jeep.jpg',
            },
            dealership: {
              name: 'Jeep Detroit',
              address: '500 Woodward Ave',
              city: 'Detroit',
              phone: '313-555-0909',
            },
            distance: 24.5,
          },
        ],
      },
    };

    api.get.mockResolvedValue({ data: mockRecommendations });

    render(<NearbyRecommendations vehicleId={mockVehicleId} vehicleQuantity={0} />);

    // Wait for the loading to finish and content to render
    await waitFor(() => {
      expect(screen.getByText('Same Vehicle Available Nearby')).toBeInTheDocument();
    });

    expect(screen.getByText('Similar Vehicles You May Like')).toBeInTheDocument();

    // Verify same vehicle fields are populated
    expect(screen.getByText('Ford')).toBeInTheDocument();
    expect(screen.getByText('Explorer')).toBeInTheDocument();
    expect(screen.getByText('Ford Dearborn')).toBeInTheDocument();
    expect(screen.getByText('Dearborn')).toBeInTheDocument();
    expect(screen.getByText('11.2 km away')).toBeInTheDocument();

    // Verify similar vehicle fields are populated
    expect(screen.getByText('Jeep')).toBeInTheDocument();
    expect(screen.getByText('Grand Cherokee')).toBeInTheDocument();
    expect(screen.getByText('Jeep Detroit')).toBeInTheDocument();
    expect(screen.getByText('Detroit')).toBeInTheDocument();
    expect(screen.getByText('24.5 km away')).toBeInTheDocument();
  });

  it('should display friendly empty state when no recommendations are found', async () => {
    const mockRecommendations = {
      success: true,
      data: {
        sameCars: [],
        similarCars: [],
      },
    };

    api.get.mockResolvedValue({ data: mockRecommendations });

    render(<NearbyRecommendations vehicleId={mockVehicleId} vehicleQuantity={0} />);

    await waitFor(() => {
      expect(
        screen.getByText('No nearby dealerships currently have this vehicle or a similar one in stock.')
      ).toBeInTheDocument();
    });
  });

  it('should display error message on API failure without breaking the page', async () => {
    api.get.mockRejectedValue(new Error('Network Error'));

    render(<NearbyRecommendations vehicleId={mockVehicleId} vehicleQuantity={0} />);

    await waitFor(() => {
      expect(screen.getByText('Failed to load nearby recommendations.')).toBeInTheDocument();
    });
  });
});
