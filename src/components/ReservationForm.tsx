import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CalendarDots, Clock, Users, Phone, Envelope, NotePencil, X, Armchair, Warning } from '@phosphor-icons/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Reservation, NewReservation } from '@/lib/types';
import { generateTimeSlots, formatShortDate, getAvailableTables, isTimeSlotAvailable } from '@/lib/reservations';
import { es } from 'date-fns/locale';

interface ReservationFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (reservation: NewReservation) => void;
  editingReservation?: Reservation | null;
  allReservations: Reservation[];
  totalTables: number;
}

export function ReservationForm({ open, onClose, onSubmit, editingReservation, allReservations, totalTables }: ReservationFormProps) {
  const [formData, setFormData] = useState<NewReservation>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    notes: ''
  });
  
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [availabilityWarning, setAvailabilityWarning] = useState<string>('');
  
  const timeSlots = generateTimeSlots();
  
  useEffect(() => {
    if (formData.date && formData.time) {
      const available = getAvailableTables(
        allReservations,
        formData.date,
        formData.time,
        totalTables
      );
      
      if (available === 0) {
        setAvailabilityWarning('⚠️ No hay mesas disponibles para este horario');
      } else if (available <= 3) {
        setAvailabilityWarning(`⚠️ Solo quedan ${available} ${available === 1 ? 'mesa disponible' : 'mesas disponibles'}`);
      } else {
        setAvailabilityWarning('');
      }
    } else {
      setAvailabilityWarning('');
    }
  }, [formData.date, formData.time, allReservations, totalTables]);
  
  useEffect(() => {
    if (editingReservation) {
      setFormData({
        name: editingReservation.name,
        email: editingReservation.email,
        phone: editingReservation.phone,
        date: editingReservation.date,
        time: editingReservation.time,
        guests: editingReservation.guests,
        notes: editingReservation.notes || ''
      });
      setSelectedDate(new Date(editingReservation.date));
    } else {
      resetForm();
    }
  }, [editingReservation, open]);
  
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: 2,
      notes: ''
    });
    setSelectedDate(undefined);
    setErrors({});
  };
  
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es obligatorio';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es obligatorio';
    }
    
    if (!formData.date) {
      newErrors.date = 'La fecha es obligatoria';
    }
    
    if (!formData.time) {
      newErrors.time = 'La hora es obligatoria';
    }
    
    if (formData.guests < 1) {
      newErrors.guests = 'Debe ser al menos 1 persona';
    }
    
    if (formData.date && formData.time) {
      const excludeId = editingReservation?.id;
      if (!isTimeSlotAvailable(allReservations, formData.date, formData.time, totalTables, excludeId)) {
        newErrors.time = 'No hay mesas disponibles para este horario';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
      resetForm();
      onClose();
    }
  };
  
  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      setFormData(prev => ({
        ...prev,
        date: date.toISOString().split('T')[0]
      }));
    }
  };
  
  const handleGuestChange = (value: string) => {
    setFormData(prev => ({ ...prev, guests: parseInt(value) }));
  };
  
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {editingReservation ? 'Editar Reserva' : 'Nueva Reserva'}
          </DialogTitle>
          <DialogDescription>
            {editingReservation 
              ? 'Modifica los detalles de la reserva'
              : 'Completa el formulario para crear una nueva reserva'
            }
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <Users size={16} />
                NOMBRE COMPLETO
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Ej: María García"
                className={errors.name ? 'border-destructive' : ''}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name}</p>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Envelope size={16} />
                  EMAIL
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="maria@example.com"
                  className={errors.email ? 'border-destructive' : ''}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone size={16} />
                  TELÉFONO
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+34 600 000 000"
                  className={errors.phone ? 'border-destructive' : ''}
                />
                {errors.phone && (
                  <p className="text-sm text-destructive">{errors.phone}</p>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <CalendarDots size={16} />
                  FECHA
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={`w-full justify-start text-left font-normal ${
                        !selectedDate && 'text-muted-foreground'
                      } ${errors.date ? 'border-destructive' : ''}`}
                    >
                      <CalendarDots className="mr-2" />
                      {selectedDate ? formatShortDate(formData.date) : 'Selecciona una fecha'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={handleDateSelect}
                      disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                      locale={es}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                {errors.date && (
                  <p className="text-sm text-destructive">{errors.date}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="guests" className="flex items-center gap-2">
                  <Users size={16} />
                  COMENSALES
                </Label>
                <Select value={formData.guests.toString()} onValueChange={handleGuestChange}>
                  <SelectTrigger id="guests">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20].map(num => (
                      <SelectItem key={num} value={num.toString()}>
                        {num} {num === 1 ? 'persona' : 'personas'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Clock size={16} />
                HORARIO
              </Label>
              {availabilityWarning && (
                <Alert className={availabilityWarning.includes('No hay') ? 'border-destructive' : 'border-amber-500'}>
                  <Warning className="h-4 w-4" />
                  <AlertDescription className="text-sm">
                    {availabilityWarning}
                  </AlertDescription>
                </Alert>
              )}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-48 overflow-y-auto p-2 border rounded-md">
                {timeSlots.map(slot => {
                  const available = formData.date ? getAvailableTables(
                    allReservations,
                    formData.date,
                    slot,
                    totalTables
                  ) : totalTables;
                  const isUnavailable = available === 0;
                  
                  return (
                    <div key={slot} className="relative">
                      <Button
                        type="button"
                        variant={formData.time === slot ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setFormData(prev => ({ ...prev, time: slot }))}
                        className="w-full"
                        disabled={isUnavailable}
                      >
                        {slot}
                      </Button>
                      {formData.date && available > 0 && available <= 3 && (
                        <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                          {available}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
              {errors.time && (
                <p className="text-sm text-destructive">{errors.time}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes" className="flex items-center gap-2">
                <NotePencil size={16} />
                NOTAS ESPECIALES (OPCIONAL)
              </Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Alergias, ocasión especial, preferencias..."
                rows={3}
              />
            </div>
          </div>
          
          <div className="flex gap-3 justify-end pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
              {editingReservation ? 'Guardar Cambios' : 'Crear Reserva'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
