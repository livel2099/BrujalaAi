# BrújulaAI · LIVEL

Herramienta pública para revisar mensajes, noticias y posteos antes de creerlos o compartirlos. BrújulaAI ofrece una lectura orientativa con señales de alerta, nivel de riesgo inicial y pasos concretos para verificar información con calma.

## Incluye

- Analizador de texto ejecutado en el navegador.
- Detección de lenguaje alarmista, falta de fuentes, generalizaciones y llamados urgentes a actuar.
- Separación entre hechos, opiniones y supuestos.
- Guía de lectura crítica para usuarios finales.
- Recomendaciones de fuentes confiables.
- Avisos de privacidad y límites de uso.

## Instalación local

```bash
npm install
npm run dev
```

Luego abrir la URL que indique Vite, normalmente:

```bash
http://localhost:5173
```

## Producción

```bash
npm run build
npm run preview
```

La salida de producción queda en `dist/`.

## Privacidad

No pegues datos personales sensibles, contraseñas, documentos privados, historias clínicas ni información financiera privada. La herramienta es una orientación inicial y no reemplaza fuentes oficiales ni asesoramiento profesional en temas médicos, legales, financieros o de seguridad.

## Estructura

```text
brujulaai-livel/
  public/
    livel-fundador.jpeg
  src/
    main.jsx
    styles.css
  index.html
  package.json
  README.md
```

## Licencia

MIT.
