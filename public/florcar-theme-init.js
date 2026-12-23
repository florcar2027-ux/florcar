try {
  const savedTheme = window.localStorage.getItem("florcar-theme");
  document.documentElement.dataset.theme =
    savedTheme === "dark" ? "dark" : "light";
} catch (error) {
  console.warn("No se pudo leer la preferencia de tema guardada.", error);
}
