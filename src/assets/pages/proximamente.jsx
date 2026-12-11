// Página provisoria para las secciones que todavía no están hechas.
const Proximamente = ({ titulo }) => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-26">
      <p className="text-xs uppercase tracking-[0.38em] text-oro">Próximamente</p>
      <h1 className="mt-4 text-5xl">{titulo}</h1>
      <p className="mt-5 max-w-prose text-suave">Esta sección está en construcción.</p>
    </section>
  );
};

export default Proximamente;