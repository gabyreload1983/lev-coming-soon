# lev-coming-soon

Página de "muy pronto" de la Liga Ecuestre Virtual, para `ligaecuestrevirtual.com` mientras se construye la plataforma.

Es HTML, CSS y JS estáticos, sin build ni dependencias: se puede servir desde cualquier hosting (GitHub Pages, Caddy, Nginx, un bucket). Nada atado a un proveedor.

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

## Publicación en GitHub Pages

Se publica desde la rama `main`, en la raíz: cada push a `main` se publica solo, en uno o dos minutos.

- `CNAME`: el dominio propio (`ligaecuestrevirtual.com`). No borrarlo.
- `.nojekyll`: que GitHub sirva los archivos tal cual, sin pasar por Jekyll.

El dominio está registrado en DonWeb, pero el DNS lo maneja **Cloudflare**: los registros se cargan ahí, todos en **DNS only** (nube gris), así GitHub puede emitir el certificado HTTPS.

| Tipo | Nombre | Valor |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA (opcional) | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| CNAME | `www` | `gabyreload1983.github.io` |
| TXT | `_github-pages-challenge-gabyreload1983` | el código que da GitHub al verificar el dominio |

Cuando la plataforma pase al VPS, los registros `A` y `AAAA` del dominio raíz se cambian a la IP del VPS (Caddy), el `www` pasa a apuntar al VPS y se apaga GitHub Pages en este repo.

## Fuente

Atkinson Hyperlegible Next (Braille Institute), con licencia SIL OFL 1.1 (`fonts/OFL.txt`). Se sirve desde el repo, sin Google Fonts.
