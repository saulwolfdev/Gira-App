# GIRA / Wolf Night

Home React y sistema de diseño en evolución sobre el prototipo funcional GIRA V7.

```powershell
npm ci
npm run dev:all
```

| Entorno local | Entrada |
| --- | --- |
| Home React | http://localhost:3000/ |
| Design Lab React | http://localhost:3000/lab/ |
| Prototipos y administración HTML | http://localhost:3000/design-lab/index.html |
| Brand Studio | http://localhost:3000/brand-studio/index.html |
| Storybook | `npm run storybook`, http://localhost:6006/ |

Requiere Node 24 recomendado (mínimo 22.12). El prototipo original sigue disponible abriendo `index.html` y `admin.html` directamente o sirviéndolos por HTTP. La simulación cliente/admin comparte estado local del navegador cuando usan el mismo origen. Los pedidos, stock, comprobantes y pagos son demostrativos.

- [QUICKSTART para VS Code](QUICKSTART.md)
- [Auditoría y rutas](docs/auditoria-inicial.md)
- [Arquitectura](docs/arquitectura.md)
- [Guía práctica en VS Code](docs/vscode.md)
- [Deployment](docs/deployment.md)
- [Validación](docs/validacion.md)
- [Foundations](design-system/foundations/README.md)
- [Referencias](design-system/references/README.md)
- [De la intención a Figma y React · PackQuote](docs/pack-quote.md)
