import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { LoginCredentials } from '../domain/models';
import { telematicsService } from '../services/telematics';
import type { CommandRequest } from '../services/telematics/TelematicsService';
import { useAuthStore } from '../store/authStore';

export const queryKeys = {
  vehicles: ['vehicles'] as const,
  positions: ['positions'] as const,
  vehicle: (id: string) => ['vehicles', id] as const,
  track: (id: string) => ['vehicles', id, 'track'] as const,
  events: ['events'] as const,
  alarms: ['alarms'] as const,
  reports: ['reports'] as const,
};

export function useLogin() {
  const setSession = useAuthStore((state) => state.setSession);
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => telematicsService.login(credentials),
    onSuccess: setSession,
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const clearSession = useAuthStore((state) => state.clearSession);
  return useMutation({
    mutationFn: () => telematicsService.logout(),
    onSuccess: () => {
      clearSession();
      queryClient.clear();
    },
  });
}

export function useVehicles() {
  return useQuery({ queryKey: queryKeys.vehicles, queryFn: () => telematicsService.getVehicles() });
}

export function useVehicle(vehicleId: string) {
  return useQuery({ queryKey: queryKeys.vehicle(vehicleId), queryFn: () => telematicsService.getVehicleById(vehicleId), enabled: Boolean(vehicleId) });
}

export function useCurrentPositions() {
  return useQuery({ queryKey: queryKeys.positions, queryFn: () => telematicsService.getCurrentPositions(), refetchInterval: 30_000 });
}

export function useVehicleTrack(vehicleId: string) {
  const now = new Date();
  const from = new Date(now.getTime() - 4 * 60 * 60 * 1000).toISOString();
  return useQuery({
    queryKey: queryKeys.track(vehicleId),
    queryFn: () => telematicsService.getVehicleTrack({ vehicleId, from, to: now.toISOString() }),
    enabled: Boolean(vehicleId),
  });
}

export function useEvents() {
  return useQuery({ queryKey: queryKeys.events, queryFn: () => telematicsService.getEvents() });
}

export function useAlarms() {
  return useQuery({ queryKey: queryKeys.alarms, queryFn: () => telematicsService.getAlarms() });
}

export function useReports() {
  return useQuery({ queryKey: queryKeys.reports, queryFn: () => telematicsService.getReports() });
}

export function useSendCommand() {
  return useMutation({ mutationFn: (request: CommandRequest) => telematicsService.sendCommand(request) });
}
