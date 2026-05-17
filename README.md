[Uploading README.md…]()
# 📋 SENA — Sistema de Evaluación de Proyectos de Software

Sistema automatizado de calificación interna para proyectos de software del SENA, construido con **n8n**, **Google Sheets** y generación de reportes en **PDF**.

---

## 🗂️ Estructura del repositorio

```
📦 sena-evaluacion-proyectos/
├── index.html               # Plantilla HTML del reporte PDF (usada por n8n)
├── style.css                # Estilos del reporte (referencia / standalone)
├── n8n_workflow_sena.json   # Workflow de n8n listo para importar
└── README.md
```

---

## ⚙️ ¿Cómo funciona?

El flujo completo tiene **5 nodos** en n8n:

```
Google Sheets       →   Calcular          →   Generar     →   Enviar Email   →   Guardar resultado
(Leer proyectos)        Calificación          PDF               con PDF            en Sheets
```

1. **Google Sheets — Leer proyectos** lee las filas con datos de cada proyecto.
2. **Calcular Calificación** aplica la fórmula ponderada y determina el estado.
3. **Generar PDF** convierte la plantilla HTML en un reporte descargable.
4. **Enviar Email con PDF** notifica al responsable con el resultado adjunto.
5. **Guardar resultado en Sheets** registra el historial de evaluaciones.

---

## 📊 Fórmula de calificación

| Criterio     | Peso | Puntaje máximo |
|--------------|------|----------------|
| Viabilidad   | 30%  | 10             |
| Impacto      | 30%  | 10             |
| Innovación   | 20%  | 10             |
| Presupuesto  | 20%  | 10             |

```
Puntaje Final = (Viabilidad × 0.30) + (Impacto × 0.30) + (Innovación × 0.20) + (Presupuesto × 0.20)
```

### Estados

| Puntaje        | Estado       |
|----------------|--------------|
| ≥ 7.0          | ✅ APROBADO   |
| ≥ 5.0 y < 7.0  | 🟡 EN REVISIÓN |
| < 5.0          | ❌ RECHAZADO  |

---

## 🚀 Instalación y configuración

### Requisitos previos

- [n8n](https://n8n.io/) (self-hosted o cloud)
- Cuenta de Google con acceso a Google Sheets y Gmail
- Node.js ≥ 18 (si usas n8n self-hosted)

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/sena-evaluacion-proyectos.git
cd sena-evaluacion-proyectos
```

### 2. Importar el workflow en n8n

1. Abre n8n y ve a **Workflows → Import from file**
2. Selecciona `n8n_workflow_sena.json`
3. El workflow se importa con los 5 nodos listos

### 3. Configurar credenciales

En n8n, ve a **Credentials** y crea:

| Credencial            | Tipo                  | Usada en                              |
|-----------------------|-----------------------|---------------------------------------|
| Google Sheets OAuth2  | `googleSheetsOAuth2Api` | Nodo 1 (leer) y Nodo 5 (guardar)    |
| Gmail OAuth2          | `gmailOAuth2`         | Nodo 4 (enviar email)                 |

### 4. Configurar los IDs de Google Sheets

Abre el workflow en n8n y reemplaza los siguientes placeholders:

```
Nodo 1 — "Google Sheets — Leer proyectos"
  sheetId: "TU_SHEET_ID_AQUI"

Nodo 5 — "Guardar resultado en Sheets"
  sheetId: "TU_SHEET_RESULTADOS_ID"
```

> El ID del Sheet está en la URL:  
> `https://docs.google.com/spreadsheets/d/`**`ESTE_ES_EL_ID`**`/edit`

### 5. Estructura esperada del Google Sheet de entrada

| Columna         | Descripción                         | Ejemplo              |
|-----------------|-------------------------------------|----------------------|
| `idProyecto`    | Identificador único                 | PRY-2025-001         |
| `nombreProyecto`| Nombre del proyecto                 | Sistema Académico    |
| `responsable`   | Nombre del aprendiz o equipo        | Ana García           |
| `emailResponsable` | Correo para notificación         | ana@ejemplo.com      |
| `centroFormacion` | Centro SENA                       | SENA Regional Bogotá |
| `viabilidad`    | Puntaje de 0 a 10                   | 8                    |
| `impacto`       | Puntaje de 0 a 10                   | 7.5                  |
| `innovacion`    | Puntaje de 0 a 10                   | 9                    |
| `presupuesto`   | Puntaje de 0 a 10                   | 6                    |

---

## 🖥️ Dashboard interactivo (frontend)

El `index.html` incluido es la **plantilla del reporte PDF** que n8n procesa internamente. Si buscas el dashboard visual con formulario interactivo, sliders en tiempo real y vista previa del reporte, está disponible como aplicación web separada en la carpeta `/dashboard` (próximamente).

### Previsualizar el reporte localmente

```bash
# Con cualquier servidor estático, por ejemplo:
npx serve .

# O simplemente abre index.html en el navegador
# (los campos {{ $json.* }} aparecerán vacíos fuera de n8n)
```

---

## 📁 Variables de plantilla (n8n)

El `index.html` usa la sintaxis de expresiones de n8n. Estas variables se resuelven automáticamente durante la ejecución del workflow:

| Variable                  | Descripción                          |
|---------------------------|--------------------------------------|
| `{{ $json.idProyecto }}`  | ID del proyecto                      |
| `{{ $json.nombreProyecto }}` | Nombre del proyecto               |
| `{{ $json.responsable }}` | Nombre del responsable               |
| `{{ $json.centroFormacion }}` | Centro de formación              |
| `{{ $json.fechaEvaluacion }}` | Fecha generada automáticamente   |
| `{{ $json.viabilidad }}`  | Puntaje de viabilidad                |
| `{{ $json.impacto }}`     | Puntaje de impacto                   |
| `{{ $json.innovacion }}`  | Puntaje de innovación                |
| `{{ $json.presupuesto }}` | Puntaje de presupuesto               |
| `{{ $json.puntajeFinal }}` | Puntaje calculado                   |
| `{{ $json.estado }}`      | APROBADO / EN REVISIÓN / RECHAZADO   |
| `{{ $json.mensajeEstado }}` | Mensaje descriptivo del resultado  |

---

## 🛠️ Tecnologías utilizadas

| Herramienta     | Uso                                      |
|-----------------|------------------------------------------|
| n8n             | Automatización del flujo completo        |
| Google Sheets   | Fuente de datos y registro de resultados |
| Gmail API       | Envío de notificaciones con PDF adjunto  |
| HTML + CSS      | Plantilla del reporte PDF                |
| Chart.js        | Gráficos del dashboard interactivo       |

---

## 🤝 Contribuir

1. Haz un fork del repositorio
2. Crea una rama para tu feature: `git checkout -b feature/nueva-funcionalidad`
3. Haz commit de tus cambios: `git commit -m 'feat: descripción del cambio'`
4. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la licencia [MIT](LICENSE).

---

> Desarrollado para el área de **Tecnología e Innovación** del SENA.  
> Sistema de Calificación Interna · Proyectos de Software.
