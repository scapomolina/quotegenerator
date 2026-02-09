# Generador de Códigos Motivacionales

Una aplicación Next.js minimalista que genera y muestra códigos motivacionales aleatorios.

## Características

- 🎯 Generación aleatoria de códigos motivacionales
- 🌐 Intenta obtener citas de APIs externas (quotable.io)
- 🤖 Genera códigos con IA cuando la API externa no está disponible
- 🎨 Diseño minimalista con Tailwind CSS
- ⚡ Construido con Next.js 14 y TypeScript
- 🔄 Botón para refrescar y obtener nuevos códigos

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## Tecnologías Utilizadas

- **Next.js 14** - Framework React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **React** - Biblioteca de UI

## Estructura del Proyecto

```
quotegenerator/
├── app/
│   ├── api/
│   │   └── quote/
│   │       └── route.ts      # API route para obtener/generar códigos
│   ├── globals.css           # Estilos globales con Tailwind
│   ├── layout.tsx            # Layout principal
│   └── page.tsx              # Página principal
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Funcionamiento

La aplicación intenta obtener códigos motivacionales de una API externa (quotable.io). Si esto falla, utiliza una combinación de:
- Citas predefinidas almacenadas localmente
- Citas generadas por IA (simuladas)

El usuario puede hacer clic en el botón "Nuevo Código" para obtener un código diferente en cualquier momento.
