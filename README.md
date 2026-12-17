# lev-coming-soon

Página de "muy pronto" de la Liga Ecuestre Virtual, para `ligaecuestrevirtual.com` mientras se construye la plataforma.

Es HTML, CSS y JS estáticos, sin build ni dependencias: se puede servir desde cualquier hosting (Vercel, Caddy, Nginx, un bucket). Nada atado a un proveedor.

## Cambiar la fecha del contador

En `index.html`, el atributo `data-lanzamiento` de `#contador`:

```html
data-lanzamiento="2027-03-01T00:00:00-03:00"
```

El texto "Lanzamiento estimado: ..." se arma solo a partir de esa fecha. Sin JavaScript se ve el texto fijo que está en el HTML, así que conviene actualizarlo también.

## Probar en local

```bash
npx serve .
# o
python3 -m http.server 8080
```

## Despliegue en Vercel

1. En Vercel, **Add New → Project** e importar `gabyreload1983/lev-coming-soon`.
2. Framework preset: **Other**. Sin build command, output directory: la raíz (`.`).
3. Cada push a `main` se despliega solo.
4. En **Settings → Domains**, agregar `ligaecuestrevirtual.com` y `www.ligaecuestrevirtual.com`, y cargar en el DNS de DonWeb los registros que indica Vercel.

Cuando la plataforma pase al VPS, esos registros del dominio raíz se cambian a la IP del VPS (Caddy) y este proyecto de Vercel se da de baja.

## Fuente

Atkinson Hyperlegible Next (Braille Institute), con licencia SIL OFL 1.1 (`fonts/OFL.txt`). Se sirve desde el repo, sin Google Fonts.
