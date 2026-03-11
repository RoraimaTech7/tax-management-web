# 🎨 Tax Management Web Portal - Roraima Tech

Interfaz administrativa de alto rendimiento para la gestión tributaria. Este portal es el complemento visual de la **Tax Management API**, desarrollado con **Angular 19** y **Angular Material**, siguiendo estándares estéticos gubernamentales (Navy Blue Corporate Style).

---

## 🚀 Stack Tecnológico
* **Framework:** Angular 19 (Standalone Components)
* **Diseño:** Angular Material & Material Design
* **Estilos:** SCSS con arquitectura de variables institucionales.
* **Estado:** Programación Reactiva con RxJS y Observables.
* **Validaciones:** Angular Reactive Forms con validación de UUID mediante Regex.

---

## 🛠️ Funcionalidades Implementadas

### 1. Dashboard de Consulta Dinámica
Panel centralizado que permite la búsqueda de contribuyentes mediante identificadores únicos. Incluye estados de carga (`MatProgressBar`) y manejo de errores amigable para el usuario.

### 2. Historial de Liquidaciones (Data Tables)
Visualización de registros obtenidos desde la API de Spring Boot. La tabla implementa:
* **Mapeo de Datos:** Transformación de JSON a moneda y fechas locales.
* **Insignias de Estado:** Colores dinámicos para estados `PENDING`, `PAID` y `CANCELLED`.

### 3. Integración de Reportes PDF
Consumo asíncrono de flujos de datos (`Blob`) desde el endpoint de JasperReports. El sistema procesa la descarga del archivo sin recargar la aplicación ni bloquear el hilo principal.

### 4. Seguridad y Acceso
Implementación de **AuthGuard** para la protección de rutas administrativas, asegurando que solo personal autorizado (Gerencia) acceda al historial fiscal.

---

## ⚙️ Instrucciones de Ejecución
1. **Clonar:** `git clone https://github.com/RoraimaTech7/tax-management-web.git`
2. **Instalar Dependencias:** `npm install`
3. **Configurar API:** Verificar que el `account-statement.service.ts` apunte a `http://localhost:8080`.
4. **Correr:** `ng serve`

> **Nota para Evaluadores:** Para pruebas de historial, se recomienda usar el UUID: `44444444-4444-4444-4444-444444444444`.

---
Desarrollado por **Anailys Rodríguez**.