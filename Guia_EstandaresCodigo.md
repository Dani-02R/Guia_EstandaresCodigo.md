# Guía de Estándares de Código

Este documento establece las pautas de estilo y nomenclatura para el código del proyecto, con el fin de mantener la consistencia, legibilidad y calidad.

---

## 1. Nomenclatura

### Variables y Funciones (camelCase)

- Los nombres deben ser descriptivos.
- Se usa `camelCase`.
- **Aceptado**:

  ```js
  let userName = 'john';
  function calculateTotal() { ... }

  let user_name = 'john';
  function calculatetotal() { ... }
  ```

class Carro { ... }
function Usuario(nombre) { ... }

class carro { ... }
function usuario(nombre) { ... }

// Se usa un bucle for-of para evitar problemas con las propiedades enumerables de un objeto.
for (const item of items) { ... }

// Bucle for
for (const item of items) { ... }
