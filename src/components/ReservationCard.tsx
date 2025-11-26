import { motion } from 'framer-motion';
import { CalendarDots, Clock, Users, Phone, Envelope, NotePencil, PencilSimple, Trash, Check, X } from '@phosphor-icons/react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Reservation } from '@/lib/types';
import { formatShortDate, getStatusColor, getStatusLabel, getInitials, isPastReservation } from '@/lib/reservations';

interface ReservationCardProps {
  reservation: Reservation;
  onEdit: (reservation: Reservation) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Reservation['status']) => void;
}

export function ReservationCard({ reservation, onEdit, onDelete, onStatusChange }: ReservationCardProps) {
  const isPast = isPastReservation(reservation);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      <Card 
        className={`p-6 hover:shadow-md transition-all duration-200 hover:scale-[1.01] border-l-4 ${
          reservation.status === 'confirmed' ? 'border-l-secondary' :
          reservation.status === 'completed' ? 'border-l-blue-500' :
          reservation.status === 'cancelled' ? 'border-l-destructive' :
          'border-l-muted-foreground'
        } ${isPast ? 'opacity-60' : ''}`}
      >
        <div className="flex flex-col md:flex-row md:items-start gap-4">
          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-lg shrink-0">
              {getInitials(reservation.name)}
            </div>
            
            <div className="flex-1 space-y-3">
              <div>
                <h3 className="font-semibold text-lg text-foreground font-sans">{reservation.name}</h3>
                <Badge className={`mt-1 ${getStatusColor(reservation.status)}`}>
                  {getStatusLabel(reservation.status)}
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CalendarDots className="shrink-0" />
                  <span>{formatShortDate(reservation.date)}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="shrink-0" />
                  <span>{reservation.time}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="shrink-0" />
                  <span>{reservation.guests} {reservation.guests === 1 ? 'persona' : 'personas'}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="shrink-0" />
                  <span>{reservation.phone}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Envelope className="shrink-0" />
                <span className="truncate">{reservation.email}</span>
              </div>
              
              {reservation.notes && (
                <>
                  <Separator />
                  <div className="flex items-start gap-2 text-sm">
                    <NotePencil className="shrink-0 mt-0.5 text-muted-foreground" />
                    <span className="text-foreground italic">{reservation.notes}</span>
                  </div>
                </>
              )}
            </div>
          </div>
          
          <div className="flex flex-row md:flex-col gap-2">
            {reservation.status === 'pending' && (
              <Button
                size="sm"
                variant="default"
                onClick={() => onStatusChange(reservation.id, 'confirmed')}
                className="flex items-center gap-2"
              >
                <Check />
                <span className="hidden sm:inline">Confirmar</span>
              </Button>
            )}
            
            {reservation.status === 'confirmed' && !isPast && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onStatusChange(reservation.id, 'completed')}
                className="flex items-center gap-2"
              >
                <Check />
                <span className="hidden sm:inline">Completar</span>
              </Button>
            )}
            
            {(reservation.status === 'pending' || reservation.status === 'confirmed') && !isPast && (
              <>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onEdit(reservation)}
                  className="flex items-center gap-2"
                >
                  <PencilSimple />
                  <span className="hidden sm:inline">Editar</span>
                </Button>
                
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onStatusChange(reservation.id, 'cancelled')}
                  className="flex items-center gap-2 text-destructive hover:text-destructive"
                >
                  <X />
                  <span className="hidden sm:inline">Cancelar</span>
                </Button>
              </>
            )}
            
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onDelete(reservation.id)}
              className="flex items-center gap-2 text-destructive hover:text-destructive"
            >
              <Trash />
              <span className="hidden sm:inline">Eliminar</span>
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
