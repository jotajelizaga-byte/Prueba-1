import { Foto } from "./Foto";

export function Nosotros() {
  return (
    <section id="nosotros" className="gutter mx-auto grid max-w-contenido gap-10 py-16 sm:py-24 md:grid-cols-2 md:items-center md:gap-14">
      <div className="min-w-0 space-y-5">
        <p className="eyebrow">Sobre nosotros</p>
        <h2 className="text-3xl sm:text-4xl">La barra donde te llaman por tu nombre</h2>
        <div className="max-w-[60ch] space-y-4 text-tinta/85">
          <p>
            Abrimos la persiana cada mañana en la esquina de la calle del Olivo. Molemos el café al momento,
            horneamos los croissants antes de que salga el sol y la tarta de zanahoria sigue la receta de la abuela.
          </p>
          <p>
            Aquí se viene a desayunar con prisa o a quedarse toda la tarde: vecinos que leen el periódico,
            estudiantes con el portátil y la pandilla de los jueves. Hay enchufes, wifi y siempre una mesa junto a la ventana.
          </p>
        </div>
        <dl className="grid grid-cols-3 gap-4 border-t border-linea pt-5 text-sm">
          <div><dt className="text-tinta/65">Tueste</dt><dd className="font-semibold">Natural</dd></div>
          <div><dt className="text-tinta/65">Leche</dt><dd className="font-semibold">Entera, avena, sin lactosa</dd></div>
          <div><dt className="text-tinta/65">Horno</dt><dd className="font-semibold">Cada mañana</dd></div>
        </dl>
      </div>

      <div className="grid grid-cols-5 gap-3">
        <Foto
          id="1509042239860-f550ce710b93"
          alt="Café con leche con dibujo de espuma en taza de cerámica"
          sizes="(min-width: 768px) 30vw, 60vw"
          ancho={800}
          alto={1000}
          className="col-span-3 aspect-[4/5] w-full rounded-2xl"
        />
        <Foto
          id="1555507036-ab1f4038808a"
          alt="Croissants recién horneados sobre la barra"
          sizes="(min-width: 768px) 20vw, 40vw"
          ancho={600}
          alto={900}
          className="col-span-2 mt-10 aspect-[2/3] w-full rounded-2xl"
        />
      </div>
    </section>
  );
}
