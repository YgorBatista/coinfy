'use client';

import Conversor from '../components/conversor/Conversor';
import { useState } from 'react';
import { useGraphicData } from './hook/useGraphicData';
import { Footer } from '@/components/bases/Footer';
import { Header } from '@/components/bases/Header';
import { MoedaValue } from '@/components/moedaValue/MoedaValue';
import { GraphicArea } from '@/components/graphicArea/GraphicArea';
import { MoedaInfo } from '@/components/moedaInfo/MoedaInfo';

export default function Home() {
    const [moedaFrom, setMoedaFrom] = useState('BRL');
    const [moedaTo, setMoedaTo] = useState('USD');
    const { data } = useGraphicData(moedaFrom, moedaTo);

    return (
        <div className="flex flex-col justify-between transition-all duration-700 items-center justify-items-center min-h-screen font-[family-name:var(--font-geist-sans)]  mx-auto">
            <Header />

            <div className="container transition-all duration-700  flex-1 w-full flex flex-col items-center justify-between text-center ">
                <div className="mt-4">
                    <h1 className="text-2xl mt-2 font-bold text-center">Conversor de moedas </h1>
                    <h2 className="text-sm px-4 mt-2 text-gray-700 dark:text-gray-300"> Veja quanto um valor representa em outras moedas usando taxas atualizadas.</h2>
                </div>

                {/* conversor de moedas */}

                <Conversor moedaFrom={moedaFrom} setMoedaFromAction={setMoedaFrom} moedaTo={moedaTo} setMoedaToAction={setMoedaTo} />

                {/* valor da moeda */}
                <div className="w-full">
                    <MoedaValue moedaTo={moedaTo} moedaFrom={moedaFrom} />
                </div>

                {/* graficos  */}
                <div className="w-full px-4">
                    <GraphicArea moedaFrom={moedaFrom} moedaTo={moedaTo} />
                </div>

                {/* informacao da moeda */}
                <div className="w-full my-12 md:my-4 ">
                    <MoedaInfo data={data} />
                </div>

                <div className="text-gray-400 dark:text-gray-600 text-xs lg:text-sm my-2 ">fonte: frankfurtherAPI </div>
            </div>

            <Footer />
        </div>
    );
}
