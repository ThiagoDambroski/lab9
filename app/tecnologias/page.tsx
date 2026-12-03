import Image from 'next/image';
import tecnologias from '@/app/data/tecnologias.json';

export default function Tecnologias() {
  return (
    <div>
      <h2>Tecnologias Exploradas</h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {tecnologias.map(tecnologia => (
          <article key={tecnologia.title} className="flex flex-col items-center rounded-xl bg-white p-4 text-center shadow-sm">
            <h3 className="font-bold">{tecnologia.title}</h3>
            <Image
              src={`/tecnologias/${tecnologia.image}`}
              alt={`Logotipo de ${tecnologia.title}`}
              width={80}
              height={80}
              className="my-3 h-20 w-20 object-contain"
            />
            <p>{tecnologia.description}</p>
            <p className="mt-auto font-bold">Rating: {tecnologia.rating}/5</p>
          </article>
        ))}
      </div>
    </div>
  );
}
