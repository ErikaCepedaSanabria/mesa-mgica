import { motion } from 'framer-motion';
import { ForkKnife, Plus } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface EmptyStateProps {
  onCreateReservation: () => void;
}

export function EmptyState({ onCreateReservation }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="p-12 text-center">
        <div className="flex flex-col items-center gap-6 max-w-md mx-auto">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
            <ForkKnife size={48} className="text-primary" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-semibold text-foreground">
              No hay reservas todavía
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Comienza creando tu primera reserva para gestionar las mesas de tu restaurante de forma eficiente
            </p>
          </div>
          
          <Button 
            size="lg"
            onClick={onCreateReservation}
            className="bg-accent text-accent-foreground hover:bg-accent/90 flex items-center gap-2"
          >
            <Plus size={20} weight="bold" />
            <span>Crear Primera Reserva</span>
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
