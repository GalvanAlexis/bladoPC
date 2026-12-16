# ISS-219: Menú Hamburguesa con "Iniciar sesión"

## Resumen
Reemplazar la sección "Admin / Panel Admin" del menú lateral por "Iniciar sesión" apuntando a `/login`, agregar un acceso discreto en la navegación de escritorio y dejar coherentes los atributos del menú hamburguesa.

## Contexto y Motivación
- `Sidebar.tsx` muestra una sección "Admin" con el botón "Panel Admin" que lleva a `/login`.
- El usuario decidió que el acceso se llame "Iniciar sesión" y que el destino final sea el dashboard personal `/mi-panel` (ISS-220).
- En `Navbar.tsx` el botón hamburguesa usa `popoverTarget="mobile-menu"` y `aria-controls="mobile-menu"`; hay que verificar que el panel tenga el `id="mobile-menu"` correspondiente.
- No hay acceso a iniciar sesión en escritorio.

## Archivos a Modificar
- [MODIFY] `src/components/Sidebar.tsx` — reemplazar la sección "Admin" por "Iniciar sesión" (enlace a `/login`).
- [MODIFY] `src/components/Navbar.tsx` — agregar enlace discreto "Iniciar sesión" en escritorio y verificar coherencia `popoverTarget`/`id`/`aria-controls`.
- [MODIFY] `src/__tests__/components/Sidebar.test.tsx` — actualizar aserciones a "Iniciar sesión" y destino `/login`.

## Tareas
- [ ] Crear rama `feature/ISS-219-menu-iniciar-sesion`.
- [ ] Consultar `modern-web-guidance` antes de modificar navegación.
- [ ] Reemplazar la sección "Admin" de `Sidebar.tsx` por "Iniciar sesión".
- [ ] Agregar el acceso "Iniciar sesión" en escritorio en `Navbar.tsx`.
- [ ] Verificar el funcionamiento accesible del popover del menú móvil.
- [ ] Actualizar tests de `Sidebar`.
- [ ] Ejecutar `npm run lint && npm test && npm run build`.

## Quality Gate Determinista
`npm run lint && npm test && npm run build`
