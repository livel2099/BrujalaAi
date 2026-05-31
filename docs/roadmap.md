# Notas de producción BrújulaAI

BrújulaAI se entrega como una experiencia pública centrada en una tarea: ayudar a revisar contenido antes de compartirlo.

## Alcance visible

- Analizador de texto en el navegador.
- Resultado orientativo con riesgo estimado.
- Señales de alerta explicadas en lenguaje claro.
- Separación entre hechos, opiniones y supuestos.
- Guía breve de lectura crítica.
- Recomendaciones de fuentes confiables.
- Avisos de privacidad y límites de uso.

## Criterios de publicación

- La primera pantalla debe ser la herramienta usable.
- No se muestran planes técnicos ni flujos ajenos al usuario final.
- Los textos deben hablarle al usuario final.
- La app debe poder compilarse con `npm run build`.
- La salida lista para hosting estático queda en `dist/`.

## Revisión antes de publicar

1. Ejecutar `npm run build`.
2. Probar `npm run preview`.
3. Verificar que no haya textos de prueba o planificación.
4. Confirmar que el logo cargue desde `public/livel-fundador.jpeg`.
5. Revisar el sitio en escritorio y móvil.
