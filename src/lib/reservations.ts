import { Reservation, ReservationStatus } from './types';

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
}

export function formatShortDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date);
}

export function getStatusColor(status: ReservationStatus): string {
  const colors = {
    pending: 'bg-muted text-muted-foreground',
    confirmed: 'bg-secondary text-secondary-foreground',
    completed: 'bg-blue-100 text-blue-800',
    cancelled: 'bg-destructive/10 text-destructive'
  };
  return colors[status];
}

export function getStatusLabel(status: ReservationStatus): string {
  const labels = {
    pending: 'Pendiente',
    confirmed: 'Confirmada',
    completed: 'Completada',
    cancelled: 'Cancelada'
  };
  return labels[status];
}

export function sortReservationsByDateTime(reservations: Reservation[]): Reservation[] {
  return [...reservations].sort((a, b) => {
    const dateA = new Date(`${a.date} ${a.time}`);
    const dateB = new Date(`${b.date} ${b.time}`);
    return dateB.getTime() - dateA.getTime();
  });
}

export function filterReservationsByStatus(
  reservations: Reservation[],
  filter: 'all' | 'current' | 'past'
): Reservation[] {
  const now = new Date();
  
  if (filter === 'all') {
    return reservations;
  }
  
  if (filter === 'current') {
    return reservations.filter(r => {
      const resDate = new Date(`${r.date} ${r.time}`);
      return resDate >= now && r.status !== 'cancelled' && r.status !== 'completed';
    });
  }
  
  if (filter === 'past') {
    return reservations.filter(r => {
      const resDate = new Date(`${r.date} ${r.time}`);
      return resDate < now || r.status === 'completed' || r.status === 'cancelled';
    });
  }
  
  return reservations;
}

export function generateTimeSlots(): string[] {
  const slots: string[] = [];
  const startHour = 12;
  const endHour = 23;
  
  for (let hour = startHour; hour <= endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      if (hour === endHour && minute > 0) break;
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      slots.push(timeString);
    }
  }
  
  return slots;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function isPastReservation(reservation: Reservation): boolean {
  const resDate = new Date(`${reservation.date} ${reservation.time}`);
  return resDate < new Date();
}

export function getReservationsForTimeSlot(
  reservations: Reservation[],
  date: string,
  time: string
): Reservation[] {
  return reservations.filter(
    r => r.date === date && 
         r.time === time && 
         r.status !== 'cancelled' &&
         r.status !== 'completed'
  );
}

export function isTimeSlotAvailable(
  reservations: Reservation[],
  date: string,
  time: string,
  totalTables: number,
  excludeReservationId?: string
): boolean {
  const activeReservations = reservations.filter(
    r => r.date === date && 
         r.time === time && 
         r.status !== 'cancelled' &&
         r.status !== 'completed' &&
         r.id !== excludeReservationId
  );
  
  return activeReservations.length < totalTables;
}

export function getAvailableTables(
  reservations: Reservation[],
  date: string,
  time: string,
  totalTables: number
): number {
  const activeReservations = reservations.filter(
    r => r.date === date && 
         r.time === time && 
         r.status !== 'cancelled' &&
         r.status !== 'completed'
  );
  
  return totalTables - activeReservations.length;
}
