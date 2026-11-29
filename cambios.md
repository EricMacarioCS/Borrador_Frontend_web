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