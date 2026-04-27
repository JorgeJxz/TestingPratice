# Ejercicio de Test Básico con Open WC

Este repositorio contiene un ejercicio práctico para aprender las bases del testing de Web Components utilizando las herramientas de **Open WC** y **Lit**.

## 🚀 Descripción
El proyecto consiste en un componente de formulario de login (`my-login-form`) y una suite de pruebas que validan su comportamiento, incluyendo:
- Estado inicial del componente.
- Validaciones de email y contraseña.
- Mensajes de error dinámicos.
- Habilitación/deshabilitación del botón de envío.
- Despacho de eventos personalizados (`login-submit`).
- Simulación de estado de carga.

## 🛠️ Herramientas utilizadas
- [Lit](https://lit.dev/): Para la creación del componente.
- [@open-wc/testing](https://open-wc.org/docs/testing/testing-package/): Framework de pruebas.
- [@web/test-runner](https://modern-web.dev/docs/test-runner/overview/): Ejecutor de tests en navegadores reales.

## ⚙️ Instalación

1. Clona el repositorio.
2. Instala las dependencias:
   ```bash
   npm install
   ```

## 🧪 Ejecutar Tests

Para correr los tests una vez:
```bash
npm run test
```

Para correr los tests en modo observador (watch mode):
```bash
npm run test:watch
```

---
*Este es solo un ejercicio educativo de introducción al testing en Web Components.*
