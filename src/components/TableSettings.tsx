import { useState } from 'react';
import { motion } from 'framer-motion';
import { Armchair, X } from '@phosphor-icons/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';

interface TableSettingsProps {
  open: boolean;
  onClose: () => void;
  totalTables: number;
  onSave: (tables: number) => void;
}

export function TableSettings({ open, onClose, totalTables, onSave }: TableSettingsProps) {
  const [tables, setTables] = useState(totalTables);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (tables < 1) {
      setError('Debe haber al menos 1 mesa disponible');
      return;
    }
    
    if (tables > 100) {
      setError('El máximo es 100 mesas');
      return;
    }
    
    onSave(tables);
    onClose();
  };

  const handleTablesChange = (value: string) => {
    const num = parseInt(value) || 0;
    setTables(num);
    setError('');
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <Armchair size={24} />
            Configuración de Mesas
          </DialogTitle>
          <DialogDescription>
            Establece la cantidad total de mesas disponibles en tu restaurante
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <Card className="p-6 bg-muted/50">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tables" className="text-base font-semibold">
                  Número de mesas disponibles
                </Label>
                <Input
                  id="tables"
                  type="number"
                  min="1"
                  max="100"
                  value={tables}
                  onChange={(e) => handleTablesChange(e.target.value)}
                  className={`text-lg ${error ? 'border-destructive' : ''}`}
                  placeholder="Ej: 20"
                />
                {error && (
                  <p className="text-sm text-destructive">{error}</p>
                )}
              </div>
              
              <div className="pt-2 space-y-2 text-sm text-muted-foreground">
                <p>💡 <strong>Tip:</strong> Esta configuración determina cuántas reservas simultáneas puedes aceptar para cada horario.</p>
                <p>📊 Las reservas se validarán contra este límite para evitar sobrecupo.</p>
              </div>
            </div>
          </Card>
          
          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
              Guardar Configuración
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
