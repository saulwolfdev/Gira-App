import { ImageComparison } from "./image-comparison";

export default function ImageLabPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <main className="lab-page image-lab">
      <p>
        <a href={basePath + "/lab/"}>← Design Lab</a>
      </p>
      <h1>Image Lab</h1>
      <p>Compará un mismo recurso en distintas composiciones.</p>
      <ImageComparison basePath={basePath} />
      <p>
        <a href={basePath + "/dev-hub/design-system/#image-system"}>
          Ver muestras del Design System
        </a>
        {" · "}
        <a href={basePath + "/studio/"}>Abrir Brand Studio</a>
      </p>
    </main>
  );
}
