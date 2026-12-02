import { Home } from "../features/home/home";

export default function HomePage() {
  return <Home basePath={process.env.NEXT_PUBLIC_BASE_PATH ?? ""} />;
}
