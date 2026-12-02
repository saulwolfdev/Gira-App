/* global ADMIN, S, P, go, save, render */
// Entrada acotada para navegar desde React al mock sin reemplazar su estado.
if (!ADMIN) {
  const parameters = new URLSearchParams(window.location.search);
  const view = parameters.get("view");
  const supportedViews = [
    "home",
    "catalog",
    "offers",
    "cart",
    "account",
    "product",
  ];
  if (view && supportedViews.includes(view)) {
    if (view === "catalog" || view === "offers")
      S.filter = view === "offers" ? "Ofertas" : "Todos";
    if (view === "product") {
      const product = parameters.get("product");
      if (product !== null && /^[0-5]$/.test(product) && P[Number(product)]) {
        S.product = Number(product);
        S.qty = 3;
        S.envases = 0;
        go("product");
      }
    } else {
      go(view);
    }
    if (parameters.get("layout") === "toggle")
      S.layout = S.layout === "bottom" ? "top" : "bottom";
    S.lab = parameters.get("lab") === "1";
    save();
    render();
  }
}
