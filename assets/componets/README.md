# Carpeta `src/assets/componets` — DEPRECADA

Esta carpeta se mantiene temporalmente por compatibilidad pero está deprecada.

Motivo
- Los componentes fueron reorganizados hacia una estructura basada en Atomic Design bajo `src/components` (atoms/, molecules/, organisms/, templates/, pages/).
- Para evitar romper imports existentes en el corto plazo, esta carpeta contiene re-exports que apuntan a la nueva ubicación.

Qué debes saber
- No edites componentes directamente dentro de esta carpeta: los archivos fuente reales están en `src/components`.
- Usa las nuevas rutas al importar componentes en código nuevo. Ejemplos:
  - Antiguo: `import Cart from "../components/cart/cart";`
  - Nuevo:  `import Cart from "../components/organisms/Cart";`
  - Antiguo: `import ItemCount from "../components/itemCount/ItemCount";`
  - Nuevo:  `import ItemCount from "../components/atoms/ItemCount";`

Pasos recomendados para migrar (sugeridos)
1. Busca imports antiguos en tu proyecto y actualízalos (IDE o grep):

   # ejemplo (PowerShell)
   Select-String -Path . -Pattern "components/(cart|itemCount|item|checkout)" -SimpleMatch -List

   # ejemplo (git-bash / WSL)
   grep -R "components/" -n -- "src" | grep -E "cart|itemCount|item|checkout"

2. Reemplaza los imports por las nuevas rutas. Puedes hacerlo con la herramienta de tu editor o con scripts de búsqueda/replace.
3. Ejecuta la app y prueba rutas principales: `/`, `/cart`, `/checkout`, `/item/:id`.
4. Cuando estés seguro de que ninguna dependencia externa usa la ruta antigua, eliminaré esta carpeta `src/assets/componets`.

Plazo y limpieza
- Esta carpeta se mantendrá temporalmente por seguridad. Si quieres, puedo programar su eliminación automática o hacerlo manualmente cuando indiques que estemos listos.

Contacto
- Si necesitas que haga la migración automática de imports en todo el repo, dímelo y lo ejecuto.

Gracias por migrar a la nueva estructura — mejora la mantenibilidad del proyecto.
