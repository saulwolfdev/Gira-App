import { ProductImage } from "../../../components/ui/product-image";
import { productArtwork } from "../../../features/products/product-artwork";
import "./image-lab.css";

const samples = [
  { label: "Carbón", id: "dark" },
  { label: "Claro", id: "light" },
  { label: "Cuadrícula alfa", id: "checker" },
] as const;

export function ImageSystemSamples({ basePath }: { basePath: string }) {
  return (
    <section
      className="image-system-samples"
      id="image-system"
      aria-labelledby="image-system-title"
    >
      <h2 id="image-system-title">Image System</h2>
      <p>
        Brahma Chopp y Heineken renderizadas con el componente ProductImage.
      </p>
      <div className="image-lab-grid">
        {samples.map(({ label, id }) => (
          <figure key={id} className="image-lab-figure">
            <figcaption>{label}</figcaption>
            <div className="image-lab-stage" data-surface={id}>
              <div className="image-system-art">
                <ProductImage
                  product="brahma"
                  context="card"
                  basePath={basePath}
                />
                <ProductImage
                  product="heineken"
                  context="card"
                  basePath={basePath}
                />
              </div>
            </div>
          </figure>
        ))}
      </div>
      <ul>
        <li>
          Conservar la relación de aspecto, las etiquetas y el halo inferior.
        </li>
        <li>
          Permitir el esfumado en el borde y recortar solo por decisión de
          composición.
        </li>
        <li>
          Evitar estirar la botella, forzar un fondo opaco o duplicar sombras y
          halos.
        </li>
      </ul>
      <p>
        <a href={basePath + "/lab/images/"}>
          Probar composiciones en Image Lab
        </a>
      </p>
      <ul>
        {(["brahma", "heineken"] as const).map((key) => {
          const { name, photo } = productArtwork[key];
          return (
            photo && (
              <li key={key}>
                <a href={basePath + "/" + photo.src}>{name} · PNG original</a>
              </li>
            )
          );
        })}
      </ul>
    </section>
  );
}
