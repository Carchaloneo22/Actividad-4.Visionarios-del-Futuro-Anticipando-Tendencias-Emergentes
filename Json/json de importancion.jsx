{
  "nodes": [
    {
      "parameters": {
        "operation": "getRows",
        "sheetId": "",
        "range": "A:H",
        "headerRow": true
      },
      "id": "1",
      "name": "Google Sheets Trigger",
      "type": "n8n-nodes-base.googleSheetsTrigger",
      "typeVersion": 2,
      "position": [
        -780,
        -300
      ]
    },
    {
      "parameters": {
        "functionCode": "const proyecto = $input.first().json;\n\nconst viabilidad = Number(proyecto.viabilidad || 0);\nconst impacto = Number(proyecto.impacto || 0);\nconst innovacion = Number(proyecto.innovacion || 0);\nconst presupuesto = Number(proyecto.presupuesto || 0);\n\nproyecto.puntajeFinal = (viabilidad * 0.30) + (impacto * 0.30) + (innovacion * 0.20) + (presupuesto * 0.20);\n\nif (proyecto.puntajeFinal >= 7) {\n  proyecto.estado = \"APROBADO\";\n  proyecto.mensajeEstado = \"¡Felicidades! Tu proyecto ha sido APROBADO. Cumple con todos los criterios establecidos.\";\n} else if (proyecto.puntajeFinal >= 5) {\n  proyecto.estado = \"EN REVISIÓN\";\n  proyecto.mensajeEstado = \"Tu proyecto está EN REVISIÓN. Cumple parcialmente los criterios, requiere ajustes.\";\n} else {\n  proyecto.estado = \"RECHAZADO\";\n  proyecto.mensajeEstado = \"Tu proyecto ha sido RECHAZADO. No alcanza el puntaje mínimo requerido.\";\n}\n\nproyecto.fechaEvaluacion = new Date().toLocaleDateString('es-CO', {\n  day: '2-digit',\n  month: '2-digit',\n  year: 'numeric'\n});\n\nreturn [{json: proyecto}];"
      },
      "id": "2",
      "name": "Calcular Calificación",
      "type": "n8n-nodes-base.function",
      "typeVersion": 1,
      "position": [
        -560,
        -300
      ]
    },
    {
      "parameters": {
        "html": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n    <meta charset=\"UTF-8\">\n    <style>\n        body { font-family: Arial, sans-serif; padding: 20px; }\n        .header { text-align: center; border-bottom: 2px solid #2c3e50; padding-bottom: 10px; }\n        .title { color: #2c3e50; font-size: 22px; font-weight: bold; }\n        .sub-title { font-size: 14px; color: #7f8c8d; }\n        .content { margin-top: 20px; }\n        .data-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; }\n        .label { font-weight: bold; color: #34495e; }\n        .resultado { margin-top: 30px; padding: 15px; text-align: center; font-size: 18px; font-weight: bold; border-radius: 5px; }\n        .aprobado { background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb; }\n        .revision { background-color: #fff3cd; color: #856404; border: 1px solid #ffeeba; }\n        .rechazado { background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }\n        .puntaje { font-size: 24px; margin-top: 10px; }\n    </style>\n</head>\n<body>\n    <div class=\"header\">\n        <div class=\"title\">REPORTE DE EVALUACIÓN DE PROYECTO</div>\n        <div class=\"sub-title\">Sistema de Calificación Interna</div>\n    </div>\n\n    <div class=\"content\">\n        <div class=\"data-row\">\n            <span class=\"label\">ID del Proyecto:</span>\n            <span>{{ $json.idProyecto }}</span>\n        </div>\n        <div class=\"data-row\">\n            <span class=\"label\">Nombre del Proyecto:</span>\n            <span>{{ $json.nombreProyecto }}</span>\n        </div>\n        <div class=\"data-row\">\n            <span class=\"label\">Responsable:</span>\n            <span>{{ $json.responsable }}</span>\n        </div>\n        <div class=\"data-row\">\n            <span class=\"label\">Fecha de Evaluación:</span>\n            <span>{{ $json.fechaEvaluacion }}</span>\n        </div>\n\n        <br><b>\ud83d\udcca Detalle de Calificación:</b><br><br>\n\n        <div class=\"data-row\">\n            <span class=\"label\">Viabilidad (30%):</span>\n            <span>{{ $json.viabilidad }}</span>\n        </div>\n        <div class=\"data-row\">\n            <span class=\"label\">Impacto (30%):</span>\n            <span>{{ $json.impacto }}</span>\n        </div>\n        <div class=\"data-row\">\n            <span class=\"label\">Innovación (20%):</span>\n            <span>{{ $json.innovacion }}</span>\n        </div>\n        <div class=\"data-row\">\n            <span class=\"label\">Presupuesto (20%):</span>\n            <span>{{ $json.presupuesto }}</span>\n        </div>\n\n        <div class=\"resultado {{ $json.estado.toLowerCase() }}\">\n            <div>ESTADO: {{ $json.estado }}</div>\n            <div class=\"puntaje\">Puntaje Final: {{ Math.round($json.puntajeFinal * 100) / 100 }} / 10</div>\n            <div style=\"margin-top: 10px; font-size: 14px; font-weight: normal;\">{{ $json.mensajeEstado }}</div>\n        </div>\n    </div>\n</body>\n</html>",
        "fileName": "Reporte_{{ $json.nombreProyecto }}_{{ $json.estado }}.pdf"
      },
      "id": "3",
      "name": "HTML to PDF",
      "type": "n8n-nodes-base.htmlToPdf",
      "typeVersion": 1,