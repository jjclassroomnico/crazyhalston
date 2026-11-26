# CrazyHalston — Assets

## Herramientas IA recomendadas (gratuitas)

| Herramienta | Enlace | Créditos gratis | Mejor para |
|---|---|---|---|
| **Google ImageFX** (Imagen 4) | https://imagefx.google.com | Generoso diario, sin tarjeta | Fondo de oficina, escena principal |
| **Ideogram** | https://ideogram.ai | ~25 imágenes/día | Personajes, objetos con calidad |
| **SEELE.ai** | https://www.seeles.ai | Ilimitado (registro gratis) | Sprite sheets, assets de juego |
| **Sprite-AI** | https://sprite-ai.art | Gratis sin registro | Sprites pixel art + animaciones |
| **Bing Image Creator** | https://bing.com/create | Ilimitado | Pruebas rápidas |

---

## Prompts para generar cada asset

### 1. Fondo de oficina (ImageFX o Ideogram)
```
A luxurious NYC penthouse office at night, floor-to-ceiling windows
with panoramic Manhattan skyline, dark parquet wood floor, elegant
1970s interior, warm golden dim lighting, cinematic wide angle,
photorealistic --ar 16:9
```
Guardar como: `assets/bg-office.png`

### 2. Halston — 3 poses (ImageFX o Ideogram)

**Pose idle:**
```
Full body illustration of a man in elegant black tailored suit,
white shirt open collar, slicked back dark hair, tall slim
confident posture, flat vector style, neutral background --ar 3:4
```
Guardar como: `assets/halston-idle.png`

**Pose ataque/lunge:**
```
Same character lunging forward angrily, one arm extended,
aggressive dynamic pose, flat vector style, transparent --ar 3:4
```
Guardar como: `assets/halston-attack.png`

**Pose celebración:**
```
Same character arms raised in triumph, looking up, flat vector
style, transparent background --ar 3:4
```
Guardar como: `assets/halston-celebrate.png`

### 3. Trabajadores (ImageFX o Ideogram) — mismos 3 en un prompt
```
Three fashion workers full body standing, left: male tailor in
gray work coat with measuring tape, center: female designer in
dark turtleneck and glasses, right: young assistant in white
shirt, flat illustration matching warm beige palette --ar 16:9
```
Recortar individualmente como:
- `assets/worker1-costurero.png`
- `assets/worker2-disenador.png`
- `assets/worker3-ayudante.png`

### 4. Objetos (SEELE.ai o Sprite-AI) — PNGs individuales

```
idle vintage ashtray with lit cigarette, transparent background
```
→ `assets/obj-cigarette.png`

```
tailor dress mannequin standing full body, transparent
```
→ `assets/obj-mannequin.png`

```
roll of cream fabric on floor, transparent
```
→ `assets/obj-fabric.png`

```
vintage sewing scissors open, silver metal, transparent
```
→ `assets/obj-scissors.png`

```
vintage rotary telephone black, transparent
```
→ `assets/obj-phone.png`

```
vintage sewing machine cream and gold, transparent
```
→ `assets/obj-sewing.png`

```
champagne bottle green glass gold foil, transparent
```
→ `assets/obj-champagne.png`

```
fashion sketch on paper, flat illustration, transparent
```
→ `assets/obj-sketch.png`

```
yellow tailor measuring tape, transparent
```
→ `assets/obj-tape.png`

---

## Estructura final esperada

```
CrazyHalston/
├── index.html
├── style.css
├── game.js
└── assets/
    ├── LEEME.md
    ├── bg-office.png
    ├── halston-idle.png
    ├── halston-attack.png
    ├── halston-celebrate.png
    ├── worker1-costurero.png
    ├── worker2-disenador.png
    ├── worker3-ayudante.png
    ├── obj-cigarette.png
    ├── obj-mannequin.png
    ├── obj-fabric.png
    ├── obj-scissors.png
    ├── obj-phone.png
    ├── obj-sewing.png
    ├── obj-champagne.png
    ├── obj-sketch.png
    └── obj-tape.png
```

## Notas

- Todos los assets deben tener fondo transparente (PNG)
- Mantener estilo consistente "flat illustration" entre todos
- Los objetos deben verse desde ángulo frontal o ligeramente superior
- Escalar los sprites de personajes a ~200-300px de alto para que encajen en la escena
