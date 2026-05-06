import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { mockVehicles } from '../../../mocks/mockData';
import { VehicleList } from '../VehicleList';

describe('VehicleList', () => {
  it('renders vehicle rows with links to detail pages', () => {
    render(
      <MemoryRouter>
        <VehicleList vehicles={mockVehicles} />
      </MemoryRouter>,
    );

    expect(screen.getByText('Truck 1001')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Truck 1001/i })).toHaveAttribute('href', '/vehicles/veh-1001');
  });
});
