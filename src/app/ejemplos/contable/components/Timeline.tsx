'use client';

import { useRef } from 'react';
import type { HistoriaItem } from '../hooks/useAdmin';


interface Props {
  historia: HistoriaItem[];
}

export default function Timeline({ historia }: Props) {
  const ref = useRef(null);
  

  return (
    <section id="historia" >
      <div ref={ref} >
        <div >
          <p>
            Historia
          </p>
          <h2>
            Nuestra trayectoria
          </h2>
          <p>
            Desde 2012 acompanando el crecimiento de PyMEs y profesionales en Chascomus.
          </p>
        </div>

        <div>
          <div />
          {historia.map((t) => (
            <div key={t.id} >
              <div>
                {t.year.slice(2)}
              </div>
              <div>
                <div>
                  {t.year}
                </div>
                <p>
                  {t.event}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
