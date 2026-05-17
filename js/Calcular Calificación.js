const proyecto = $input.first().json;

// Convertir valores de texto a número
const viabilidad = Number(proyecto.viabilidad || 0);
const impacto = Number(proyecto.impacto || 0);
const innovacion = Number(proyecto.innovacion || 0);
const presupuesto = Number(proyecto.presupuesto || 0);

// Aplicar ponderación
proyecto.puntajeFinal = (viabilidad * 0.30) + (impacto * 0.30) + (innovacion * 0.20) + (presupuesto * 0.20);

// Definir estado y mensaje
if (proyecto.puntajeFinal >= 7) {
  proyecto.estado = "APROBADO";
  proyecto.mensajeEstado = "¡Felicidades! Tu proyecto ha sido APROBADO. Cumple con todos los criterios establecidos.";
} else if (proyecto.puntajeFinal >= 5) {
  proyecto.estado = "EN REVISIÓN";
  proyecto.mensajeEstado = "Tu proyecto está EN REVISIÓN. Cumple parcialmente los criterios, requiere ajustes.";
} else {
  proyecto.estado = "RECHAZADO";
  proyecto.mensajeEstado = "Tu proyecto ha sido RECHAZADO. No alcanza el puntaje mínimo requerido.";
}

// Guardar fecha de evaluación
proyecto.fechaEvaluacion = new Date().toLocaleDateString('es-CO', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric'
});

return [{ json: proyecto }];