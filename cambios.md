#: 1. Estética
Qué cambié: Degradados más profundos, superficies translúcidas, bordes de 1
  px semitransparentes, sombras suaves, esquinas más redondas y más espacio.
  El día elegido es una pastilla con brillo. Promociones tiene un color por
  tipo, el beneficio en grande y botón con brillo. También oscurecí la barra
  "Tus cines" y corregí las líneas que cruzaban los títulos de los filtros.
Archivos: tokens.css, base.css, DateStrip, PromotionsView, HomeView,
  BillboardView, MovieView, ComplexBar, OrderSummary, CheckoutView
────────────────────────────────────────
#: 2. Anillo
Qué cambié: Lo reemplacé por "N lugares libres", "Quedan pocos", "Casi
  lleno" o "Agotado", con una barra de color y una explicación al pasar el
  cursor y para lectores de pantalla. La leyenda ya no usa porcentajes. En
  celular caben dos horarios por renglón.
Archivos: ShowtimeGroups, occupancy.ts, OccupancyRing (eliminado)
────────────────────────────────────────
#: 3. Asientos
Qué cambié: Todos tienen ícono de butaca. El seleccionado conserva su
  estilo; los de silla de ruedas usan Accessibility en violeta. La leyenda
  usa los mismos dibujos y solo menciona silla de ruedas si la sala tiene
  esos lugares.
Archivos: SeatMap, fixtures.ts
────────────────────────────────────────
#: 4. Tipo de boleto
Qué cambié: Cada asiento muestra General, Niño y Adulto mayor con su precio,
  y el tipo asignado. Si uno no está permitido, se ve el motivo.
Archivos: TicketTypePicker (nuevo), CheckoutView
────────────────────────────────────────
#: 5. Promociones
Qué cambié: Solo aparecen las que aplican por día, sala, proyección y hora.
  Si no hay ninguna: "No hay promociones para esta función".
Archivos: promotions.ts (nuevo), schemas.ts, models.ts, server.ts,
  fixtures.ts, CheckoutView, contrato-api.md
────────────────────────────────────────
#: 6. Combos
Qué cambié: Las opciones bloqueadas se ven en gris, con aria-disabled y
  cursor not-allowed. Agregué "Cantidad de combos", el botón "Agregar 3
  combos · $567" y la nota sobre la personalización.
Archivos: ProductCustomizer, FoodCatalog, FoodView, CheckoutView
────────────────────────────────────────
#: 7. Formulario
Qué cambié: Asteriscos y nota de obligatorios desde el inicio, incluidos los
  términos. Cada error aparece al salir del campo o al pagar, y al pagar el
  cursor va al primer error.
Archivos: PaymentForm
────────────────────────────────────────
#: 8. Modo de prueba
Qué cambié: Bloque aparte con estilo de herramienta de desarrollo, solo en
  el simulador.
Archivos: PaymentForm
────────────────────────────────────────
#: 9. Salir
Qué cambié: Puse tu texto y los botones "Seguir comprando" y "Salir". No
  encontré otro "liberar" visible; queda en comentarios, documentación y el
  nombre de una prueba.
Archivos: CheckoutView
────────────────────────────────────────
#: 10. Salir y Volver
Qué cambié: Salir reemplaza la compra en el historial. Volver en la ficha
  lleva al inicio si vienes de salir de una compra (o entraste directo); si
  no, regresa a la página anterior. "Atrás" ya no reabre la compra.
Archivos: CheckoutView, MovieView
────────────────────────────────────────
#: 11. Barra de fechas
Qué cambié: Centra el día moviendo solo la tira. Antes scrollIntoView bajaba
  toda la página al abrir una película.
Archivos: DateStrip
────────────────────────────────────────
#: 12. Números de asiento
Qué cambié: Cada asiento muestra su número; los de silla de ruedas conservan
  el ícono. Números de columna arriba y abajo del mapa.
Archivos: SeatMap, seatLabels (nuevo, con prueba)
────────────────────────────────────────
#: 13. Cine de la dulcería
Qué cambié: Abre en el cine de los últimos boletos comprados mientras su
  función no termine (clave nueva cp-last-ticket). Orden: cine de la URL,
  cine del carrito con productos, últimos boletos, primer cine elegido.
Archivos: lastTicket (nuevo), PurchaseView, FoodView
────────────────────────────────────────
#: 14. Folio cancelado
Qué cambié: El simulador rechaza cotizar o pagar alimentos con el folio de
  boletos cancelados (TICKET_CODE_CANCELLED), y el carrito olvida ese folio.
Archivos: server.ts, FoodCheckoutView, contract.test.ts
────────────────────────────────────────
#: 15. Pantalla de carga
Qué cambié: Cuando el sitio está listo, lo que falta de la animación se
  reproduce en 0.45 s; si tarda más, el logo completo espera. Antes siempre
  duraba unos 5.9 s.
Archivos: CineLoader, Splash, main.tsx
────────────────────────────────────────
#: 16. Código promocional de alimentos
Qué cambié: En el paso Alimentos se quitó "¿Cuándo los recoges?" (siempre
  antes de la función) y se agregó el campo de código. Descuenta solo los
  alimentos. Código de prueba del simulador: DULCERIA15 (15 %).
Archivos: PromoCodeField (nuevo), CheckoutView, OrderSummary, useCheckout,
  models, schemas, mappers, fixtures, server.ts, contract.test.ts
────────────────────────────────────────
#: 17. Cartelera y filtros
Qué cambié: La vista de lista es de una película por fila en todos los
  anchos. Botón "Filtros" junto a la barra de fechas en el inicio y en la
  ficha de película (mismos parámetros de URL que la cartelera); en celular
  queda solo el ícono.
Archivos: BillboardView, FilterPanel y FilterButton (nuevos), filters.ts,
  HomeView, MovieView
────────────────────────────────────────
#: 18. Carrito con boletos
Qué cambié: Salir de la compra ya no libera los asientos: quedan en el
  carrito mientras dura el apartado (resumen en la clave nueva
  cp-active-order). El carrito muestra película, cine, horario, asientos con
  su tipo y precio, alimentos, tiempo restante y total estimado. Desde ahí:
  continuar la compra, editar asientos (abre el paso de asientos), quitar un
  asiento o todos, y cambiar de cine u horario. El contador del encabezado
  suma boletos y alimentos. Al pagar o vencer, la compra sale del carrito.
Archivos: activeOrder (nuevo), CartDrawer, AppHeader, CheckoutView,
  PurchaseView, useCheckout, CountdownTimer (variante clara)
────────────────────────────────────────
#: 19. Una sola compra de boletos
Qué cambié: Si el carrito ya tiene boletos y se abre otra función, se
  pregunta antes de liberarlos; "Conservar mis boletos" regresa a esa compra.
  Los alimentos pasan a la nueva función si es del mismo cine. La Dulcería
  agrega los alimentos a la compra de boletos del mismo cine (sin folio).
Archivos: CheckoutView, FoodView
────────────────────────────────────────
#: 20. Editar productos
Qué cambié: "Editar" en cada producto con opciones (carrito, Dulcería y paso
  Alimentos) reabre el personalizador con lo elegido; al guardar, si queda
  igual a otra línea, se juntan. También se corrigió que cerrar un diálogo
  dentro de otro (editar desde el carrito) cerrara los dos.
Archivos: EditableOrderLines (nuevo), ProductCustomizer, OrderLines,
  cart.ts (replaceLine, con prueba), BaseDialog
────────────────────────────────────────
#: 21. Horarios en la sala
Qué cambié: Arriba del mapa, pestañas con los horarios de la misma
  película, cine y día. Cambiar pide confirmar si ya hay asientos, los
  libera y conserva los alimentos y el código promocional.
Archivos: ShowtimeTabs (nuevo), CheckoutView, useCheckout
────────────────────────────────────────
#: 22. Menús del encabezado
Qué cambié: Cartelera, Dulcería, Promociones y Club abren un panel de
  destacados al pasar el cursor (con pausa), con el botón de flecha o con
  teclado; Esc cierra y regresa el foco. Cartelera tiene pestañas Destacadas
  y Próximamente. Los nombres siguen siendo enlaces a su sección. En celular
  se usa el menú lateral de siempre.
Archivos: MegaMenu (nuevo), AppHeader
────────────────────────────────────────
#: 23. Próximamente en la cartelera
Qué cambié: Al elegir Próximamente la página ya no cambia de forma: se
  conservan la columna de filtros, la barra de fechas y la vista. Como esas
  películas no tienen funciones, las fechas se ven apagadas y los filtros
  explican por qué no aplican.
Archivos: BillboardView
────────────────────────────────────────
#: 24. Animaciones del menú superior
Qué cambié: El panel entra deslizándose y se desvanece al cerrar (conserva
  su contenido mientras sale). Pestañas, tarjetas y botón aparecen uno tras
  otro. Mientras está abierto, la página bajo el encabezado se oscurece; al
  pasar el cursor o hacer clic en esa zona, el panel se cierra. Con "reducir
  movimiento" no hay animaciones.
Archivos: MegaMenu, MegaMenu.module.css
