import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useKV } from '@github/spark/hooks';
import { ForkKnife, Plus, Gear } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Toaster, toast } from 'sonner';
import { ReservationCard } from '@/components/ReservationCard';
import { ReservationForm } from '@/components/ReservationForm';
import { EmptyState } from '@/components/EmptyState';
import { TableSettings } from '@/components/TableSettings';
import { Reservation, NewReservation } from '@/lib/types';
import { generateId, sortReservationsByDateTime, filterReservationsByStatus } from '@/lib/reservations';

function App() {
  const [reservations, setReservations] = useKV<Reservation[]>('restaurant-reservations', []);
  const [totalTables, setTotalTables] = useKV<number>('restaurant-total-tables', 20);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editingReservation, setEditingReservation] = useState<Reservation | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [reservationToDelete, setReservationToDelete] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<'all' | 'current' | 'past'>('current');

  const reservationsList = reservations || [];
  const tableCount = totalTables || 20;

  const handleCreateReservation = (newReservation: NewReservation) => {
    setReservations((current) => [
      ...(current || []),
      {
        ...newReservation,
        id: generateId(),
        status: 'pending',
        createdAt: new Date().toISOString()
      }
    ]);
    toast.success('¡Reserva creada exitosamente!', {
      description: `Mesa para ${newReservation.guests} personas el ${newReservation.date}`
    });
  };

  const handleUpdateReservation = (updatedReservation: NewReservation) => {
    if (!editingReservation) return;
    
    setReservations((current) =>
      (current || []).map(r =>
        r.id === editingReservation.id
          ? { ...r, ...updatedReservation }
          : r
      )
    );
    
    toast.success('Reserva actualizada', {
      description: 'Los cambios se han guardado correctamente'
    });
    setEditingReservation(null);
  };

  const handleDeleteReservation = (id: string) => {
    setReservationToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!reservationToDelete) return;
    
    setReservations((current) =>
      (current || []).filter(r => r.id !== reservationToDelete)
    );
    
    toast.success('Reserva eliminada', {
      description: 'La reserva ha sido eliminada del sistema'
    });
    
    setDeleteDialogOpen(false);
    setReservationToDelete(null);
  };

  const handleStatusChange = (id: string, newStatus: Reservation['status']) => {
    setReservations((current) =>
      (current || []).map(r =>
        r.id === id ? { ...r, status: newStatus } : r
      )
    );
    
    const statusMessages = {
      confirmed: '¡Reserva confirmada!',
      completed: 'Reserva completada',
      cancelled: 'Reserva cancelada'
    };
    
    toast.success(statusMessages[newStatus as keyof typeof statusMessages] || 'Estado actualizado');
  };

  const handleEditReservation = (reservation: Reservation) => {
    setEditingReservation(reservation);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingReservation(null);
  };

  const handleSaveTables = (tables: number) => {
    setTotalTables(tables);
    toast.success('Configuración actualizada', {
      description: `Ahora tienes ${tables} ${tables === 1 ? 'mesa disponible' : 'mesas disponibles'}`
    });
  };

  const filteredReservations = filterReservationsByStatus(reservationsList, filterTab);
  const sortedReservations = sortReservationsByDateTime(filteredReservations);

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-center" richColors />
      
      <div className="container max-w-6xl mx-auto p-6 md:p-8">
        <header className="mb-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <ForkKnife size={24} className="text-primary-foreground" weight="fill" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                  Reservas
                </h1>
                <p className="text-muted-foreground">Sistema de gestión de mesas</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                size="lg"
                variant="outline"
                onClick={() => setIsSettingsOpen(true)}
                className="flex items-center gap-2"
              >
                <Gear size={20} />
                <span className="hidden sm:inline">Mesas</span>
                <Badge variant="secondary" className="ml-1">
                  {tableCount}
                </Badge>
              </Button>
              <Button
                size="lg"
                onClick={() => setIsFormOpen(true)}
                className="bg-accent text-accent-foreground hover:bg-accent/90 flex items-center gap-2"
              >
                <Plus size={20} weight="bold" />
                <span>Nueva Reserva</span>
              </Button>
            </div>
          </div>
          
          {reservationsList.length > 0 && (
            <Tabs value={filterTab} onValueChange={(value) => setFilterTab(value as typeof filterTab)}>
              <TabsList className="grid w-full max-w-md grid-cols-3">
                <TabsTrigger value="current">Actuales</TabsTrigger>
                <TabsTrigger value="past">Historial</TabsTrigger>
                <TabsTrigger value="all">Todas</TabsTrigger>
              </TabsList>
            </Tabs>
          )}
        </header>

        <main>
          {sortedReservations.length === 0 ? (
            <EmptyState onCreateReservation={() => setIsFormOpen(true)} />
          ) : (
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {sortedReservations.map(reservation => (
                  <ReservationCard
                    key={reservation.id}
                    reservation={reservation}
                    onEdit={handleEditReservation}
                    onDelete={handleDeleteReservation}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </main>
      </div>

      <ReservationForm
        open={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={editingReservation ? handleUpdateReservation : handleCreateReservation}
        editingReservation={editingReservation}
        allReservations={reservationsList}
        totalTables={tableCount}
      />

      <TableSettings
        open={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        totalTables={tableCount}
        onSave={handleSaveTables}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. La reserva será eliminada permanentemente del sistema.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default App;
