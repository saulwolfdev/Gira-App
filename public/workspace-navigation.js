(() => {
  const root = new URL("./", document.currentScript.src);
  const pathname = location.pathname
    .slice(root.pathname.length)
    .replace(/\/$/, "");
  const group = pathname.split("/")[0];
  const legacy =
    group === "design-lab" &&
    !location.search.includes("lab=1") &&
    pathname.endsWith("cliente.html");
  if (
    legacy ||
    ![
      "admin",
      "admin.html",
      "mock",
      "design-lab",
      "lab",
      "studio",
      "design-system",
      "storybook",
      "workflow",
      "dev-hub",
    ].includes(group)
  )
    return;
  const active =
    { "admin.html": "admin", "design-lab": "mock" }[group] ?? group;
  const nav = document.createElement("nav");
  nav.className = "workspace-navigation";
  if (active === "storybook") nav.classList.add("workspace-navigation-storybook");
  nav.setAttribute("aria-label", "Entornos de GIRA");
  for (const [route, title] of Object.entries({
    "dev-hub": "Developer Hub",
    lab: "Design Lab",
    mock: "HTML Mock",
    studio: "Brand Studio",
    "design-system": "Design System",
    storybook: "Storybook",
    workflow: "Workflow",
    admin: "Administración",
  })) {
    const link = document.createElement("a");
    link.href = new URL(route + "/", root);
    link.textContent = title;
    if (active === route) link.setAttribute("aria-current", "page");
    nav.append(link);
  }
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = new URL("workspace-navigation.css", root);
  document.head.append(css);
  document.body.prepend(nav);
})();
