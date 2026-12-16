export type BookingStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED';
export interface Booking {
  id: number;
  serviceId: number;
  serviceTitle: string;
  userName?: string;
  vendorName?: string;
  date: string;
  address?: string;
  notes?: string;
  status: BookingStatus;
  reviewed?: boolean;
}
export interface BookingRequest { serviceId: number; date: string; address: string; notes: string; }
export const STATUS_STYLES: Record<BookingStatus, string> = {
  PENDING: 'bg-amber-100 text-amber-800',
  ACCEPTED: 'bg-blue-100 text-blue-800',
  REJECTED: 'bg-red-100 text-red-800',
  COMPLETED: 'bg-accent-light text-accent-dark',
  CANCELLED: 'bg-slate-200 text-slate-600'
};
