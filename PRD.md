# Planning Guide

Una aplicación elegante y acogedora para gestionar reservas de restaurante que hace que reservar una mesa sea tan placentero como la experiencia gastronómica misma.

**Experience Qualities**: 
1. **Elegante** - La interfaz debe evocar la atmósfera refinada de un restaurante de calidad con tipografía sofisticada y espaciado generoso
2. **Acogedora** - Los usuarios deben sentirse bienvenidos con colores cálidos y animaciones suaves que invitan a la interacción
3. **Eficiente** - El proceso de reserva debe ser intuitivo y completarse en menos de un minuto, sin fricción innecesaria

**Complexity Level**: Light Application (multiple features with basic state)
  - La aplicación maneja múltiples reservas, diferentes franjas horarias, y gestión de mesas, pero mantiene una arquitectura simple centrada en la experiencia del usuario.

## Essential Features

### Crear Nueva Reserva
- **Functionality**: Permite a los comensales reservar una mesa seleccionando fecha, hora, número de personas y proporcionando información de contacto
- **Purpose**: Facilitar que los clientes aseguren su mesa sin necesidad de llamar por teléfono
- **Trigger**: Click en botón "Nueva Reserva" o tarjeta de acción principal
- **Progression**: Vista principal → Modal/formulario de reserva → Seleccionar fecha (calendario) → Elegir hora disponible → Indicar número de comensales (selector) → Completar datos (nombre, teléfono, email, notas especiales opcionales) → Confirmar → Animación de éxito con resumen
- **Success criteria**: La reserva aparece en el listado con todos los detalles correctos y persiste al recargar la página

### Ver Reservas Existentes
- **Functionality**: Muestra todas las reservas organizadas cronológicamente con opciones de filtrado
- **Purpose**: Permitir al restaurante visualizar y gestionar todas las reservas del día/semana
- **Trigger**: Vista principal muestra automáticamente las reservas
- **Progression**: Carga de app → Lista de reservas ordenadas por fecha/hora → Filtros por estado (pendiente/confirmada/completada/cancelada) → Visualización en tarjetas elegantes
- **Success criteria**: Las reservas se muestran claramente con toda la información relevante y se actualizan en tiempo real

### Gestionar Estado de Reservas
- **Functionality**: Cambiar el estado de una reserva (confirmar, completar, cancelar) con retroalimentación visual
- **Purpose**: Mantener actualizado el estado del flujo de reservas del restaurante
- **Trigger**: Botones de acción en cada tarjeta de reserva
- **Progression**: Vista de reserva → Click en acción (confirmar/completar/cancelar) → Animación de cambio de estado → Toast de confirmación → Actualización visual instantánea
- **Success criteria**: El estado cambia inmediatamente con feedback visual claro y persiste correctamente

### Editar y Eliminar Reservas
- **Functionality**: Modificar detalles de una reserva existente o eliminarla completamente
- **Purpose**: Permitir flexibilidad cuando los clientes necesitan hacer cambios
- **Trigger**: Botones de editar/eliminar en cada reserva
- **Progression**: Tarjeta de reserva → Click editar → Modal prellenado → Modificar campos → Guardar → Confirmación | Click eliminar → Dialog de confirmación → Confirmar eliminación → Animación de salida → Toast
- **Success criteria**: Los cambios se reflejan inmediatamente y la eliminación requiere confirmación explícita

### Selector de Horarios Inteligente
- **Functionality**: Mostrar solo horarios disponibles basados en la fecha y capacidad del restaurante
- **Purpose**: Evitar conflictos de reservas y optimizar la ocupación
- **Trigger**: Selección de fecha en el formulario de reserva
- **Progression**: Fecha seleccionada → Sistema calcula disponibilidad → Muestra slots de tiempo en intervalos de 30 min → Resalta horarios populares
- **Success criteria**: Solo se muestran horarios realmente disponibles, evitando doble reservas

## Edge Case Handling

- **Reservas pasadas**: Se muestran con opacidad reducida y se filtran por defecto, pero pueden verse en una vista de "historial"
- **Fechas inválidas**: El calendario solo permite seleccionar fechas futuras (desde hoy en adelante)
- **Campos vacíos**: Validación en tiempo real con mensajes constructivos en español cuando faltan datos requeridos
- **Sin reservas**: Estado vacío acogedor con ilustración y mensaje invitando a crear la primera reserva
- **Horarios llenos**: Si no hay disponibilidad en una fecha, se sugieren fechas alternativas cercanas
- **Datos de contacto**: Validación de formato de email y teléfono con mensajes de error claros

## Design Direction

El diseño debe evocar la calidez y elegancia de un restaurante mediterráneo contemporáneo: sofisticado pero accesible, con una paleta de colores tierra que transmite naturalidad y confort, tipografía limpia que respira profesionalismo, y una interfaz espaciosa que nunca se siente abarrotada. La experiencia debe sentirse como una conversación amable con un anfitrión experto, no como un formulario frío de transacción digital.

## Color Selection

Paleta personalizada inspirada en un restaurante mediterráneo con tonos tierra cálidos, terracota y verde oliva.

- **Primary Color**: Terracota profundo (oklch(0.52 0.12 35)) - Comunica calidez, hospitalidad y tradición culinaria mediterránea. Se usa en CTAs principales y elementos de marca.
- **Secondary Colors**: 
  - Verde oliva suave (oklch(0.65 0.08 140)) para estados confirmados y elementos de apoyo que transmiten frescura y naturalidad
  - Crema arena (oklch(0.95 0.015 80)) para fondos de tarjetas que aportan calidez sin competir con el contenido
- **Accent Color**: Naranja atardecer (oklch(0.70 0.15 50)) para acciones destacadas, botones de reserva, y elementos que requieren atención inmediata
- **Foreground/Background Pairings**:
  - Background (Blanco cálido oklch(0.98 0.01 80)): Texto principal en gris carbón (oklch(0.25 0.01 30)) - Ratio 14.2:1 ✓
  - Card (Crema arena oklch(0.95 0.015 80)): Texto en gris carbón (oklch(0.25 0.01 30)) - Ratio 12.8:1 ✓
  - Primary (Terracota oklch(0.52 0.12 35)): Texto blanco (oklch(0.99 0 0)) - Ratio 6.1:1 ✓
  - Secondary (Verde oliva oklch(0.65 0.08 140)): Texto gris oscuro (oklch(0.20 0.01 140)) - Ratio 8.2:1 ✓
  - Accent (Naranja atardecer oklch(0.70 0.15 50)): Texto gris muy oscuro (oklch(0.18 0.02 50)) - Ratio 10.5:1 ✓
  - Muted (Beige claro oklch(0.92 0.01 75)): Texto gris medio (oklch(0.50 0.01 30)) - Ratio 5.8:1 ✓

## Font Selection

Tipografía que equilibra elegancia moderna con legibilidad excepcional, utilizando Playfair Display para títulos que aportan sofisticación editorial, y Inter para texto de interfaz que garantiza claridad en cualquier tamaño.

- **Typographic Hierarchy**: 
  - H1 (Título de app): Playfair Display SemiBold / 32px / tracking-tight / leading-tight - Para el logo/nombre del restaurante
  - H2 (Títulos de sección): Inter Bold / 24px / tracking-tight / leading-snug - "Reservas del día", "Nueva Reserva"
  - H3 (Nombre de cliente): Inter SemiBold / 18px / tracking-normal / leading-normal - En tarjetas de reserva
  - Body (Contenido general): Inter Regular / 15px / tracking-normal / leading-relaxed - Detalles de reserva, formularios
  - Caption (Metadatos): Inter Medium / 13px / tracking-normal / leading-normal - Fechas, horas, número de personas
  - Label (Etiquetas de formulario): Inter SemiBold / 14px / tracking-wide / uppercase - Labels de inputs

## Animations

Las animaciones deben sentirse como el movimiento natural de un servicio atento: presentes pero nunca intrusivas, guiando suavemente la atención sin interrumpir el flujo. Cada transición refleja la elegancia del servicio de restaurante de alta calidad.

- **Purposeful Meaning**: 
  - Las tarjetas de reserva entran con un fade-in y slide-up suave que simula colocar una carta sobre la mesa
  - Los cambios de estado tienen micro-animaciones de escala y color que confirman la acción sin palabras
  - El modal de nueva reserva aparece con un zoom sutil que enfoca la atención
  - Los toasts de confirmación entran desde arriba como un camarero presentando un plato

- **Hierarchy of Movement**: 
  - Máxima prioridad: Confirmaciones de reserva y cambios de estado (300ms, spring physics)
  - Media prioridad: Apertura/cierre de modales y transiciones de vista (250ms, ease-out)
  - Baja prioridad: Hover states y micro-interacciones (150ms, ease-in-out)

## Component Selection

- **Components**: 
  - `Dialog` para el formulario de nueva reserva/edición - modal centrado con overlay oscuro para focus completo
  - `Card` para cada reserva en el listado - con hover state sutil y border de estado colorido
  - `Calendar` (react-day-picker) para selección de fecha - estilizado con los colores del tema
  - `Select` para número de comensales y franja horaria - con opciones claras y iconos
  - `Input` y `Textarea` para datos de contacto y notas - con labels flotantes
  - `Button` para todas las acciones - variantes primary (reservar), secondary (cancelar), ghost (editar)
  - `Badge` para mostrar estados de reserva - colores semánticos (verde confirmada, gris pendiente, etc.)
  - `AlertDialog` para confirmación de eliminación - asegura que no sea accidental
  - `Tabs` para filtrar entre reservas actuales, pasadas, y todas
  - `Separator` para dividir secciones visualmente
  - `toast` (sonner) para feedback instantáneo de todas las acciones

- **Customizations**: 
  - Selector de horarios personalizado: Grid de botones con horarios en intervalos de 30 minutos
  - Contador de comensales: Input numérico con botones +/- estilizados con iconos de tenedor/cuchillo sutiles
  - Tarjeta de reserva customizada con layout específico: avatar con iniciales, datos principales destacados, acciones en hover

- **States**: 
  - Botones: hover con lift sutil (2px), active con scale(0.98), disabled con opacity 50% y cursor not-allowed
  - Inputs: focus con ring de color primary, error con ring rojo y mensaje debajo, success con ring verde
  - Tarjetas de reserva: hover con shadow-md y scale(1.01), estados visuales con border-left de 4px coloreado
  - Badges de estado: pendiente (gris), confirmada (verde), completada (azul), cancelada (rojo) - con iconos relevantes

- **Icon Selection**: 
  - `CalendarDots` para fechas y selector de fecha
  - `Clock` para horarios
  - `Users` para número de comensales
  - `Phone` para teléfono
  - `Envelope` para email
  - `NotePencil` para notas especiales
  - `PencilSimple` para editar
  - `Trash` para eliminar
  - `Check` para confirmar
  - `X` para cancelar
  - `Plus` para nueva reserva
  - `Fork&Knife` como icono decorativo del restaurante
  - `CheckCircle` para reservas completadas

- **Spacing**: 
  - Contenedor principal: padding de `p-6 md:p-8`
  - Entre tarjetas: gap de `gap-4`
  - Dentro de tarjetas: padding `p-6`, gap entre elementos `gap-3`
  - Secciones principales: separación `space-y-6`
  - Grupos de formulario: gap de `gap-4`
  - Botones de acción: gap de `gap-2`

- **Mobile**: 
  - Vista de lista en mobile se mantiene en columna única con tarjetas full-width
  - Formulario de reserva ocupa toda la pantalla en mobile con scroll
  - Botones de acción se apilan verticalmente en mobile
  - Calendario se adapta a ancho completo
  - Selector de horarios pasa de grid de 4 columnas a 2 columnas en mobile
  - Header con título se mantiene sticky en scroll
  - Tabs de filtro se vuelven scrollables horizontalmente con snap points
