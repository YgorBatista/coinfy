'use client';

import { LineGraphic } from './chart/LineGraphic';
import Conversor from './conversor/Conversor';
import { useEffect, useState } from 'react';
import { useGraphicData } from './hook/GraphicData';
import CountUp from 'react-countup';
import { Footer } from '@/components/bases/Footer';
import { Header } from '@/components/bases/Header';
import { getOneUnitValue } from '@/services/api';

export default function Home() {
    const [moedaFrom, setMoedaFrom] = useState('BRL');
    const [moedaTo, setMoedaTo] = useState('USD');
    const { data } = useGraphicData(moedaFrom, moedaTo);
    const [oneUnitValue, setOneUnitValue] = useState<number | null>(null);
    const rates = data && data.length ? data.map(d => d.value) : [];

    const average = rates.length ? rates.reduce((s, v) => s + v, 0) / rates.length : null;
    const min = rates.length ? Math.min(...rates) : null;
    const max = rates.length ? Math.max(...rates) : null;
    const performance = rates.length ? ((rates[rates.length - 1] - rates[0]) / Math.abs(rates[0])) * 100 : null;

    useEffect(() => {
        if (!moedaFrom || !moedaTo) return;

        getOneUnitValue(moedaFrom, moedaTo)
            .then(setOneUnitValue)
            .catch(() => setOneUnitValue(null));
    }, [moedaFrom, moedaTo]);
    return (
        <div className="flex flex-col justify-between transition-all duration-700 items-center justify-items-center min-h-screen   font-[family-name:var(--font-geist-sans)] container mx-auto">
            <Header />

            <div className=" flex-1 w-full flex flex-col items-center justify-between text-center ">
                <div className="mt-4">
                    <h1 className="text-2xl mt-2 font-bold text-center">Conversor de moedas </h1>
                    <h2 className="text-sm px-4 mt-2 text-gray-700 dark:text-gray-300"> Veja quanto um valor representa em outras moedas usando taxas atualizadas.</h2>
                </div>

                <Conversor moedaFrom={moedaFrom} setMoedaFromAction={setMoedaFrom} moedaTo={moedaTo} setMoedaToAction={setMoedaTo} />

                {/* valor da moeda  */}
                <div className="my-12">
                    <h2 className="text-xl font-bold mb-2 ">
                        Valor da moeda de {moedaFrom} para {moedaTo}
                    </h2>
                    <span className="text-6xl font-bold text-[#EAB308]  ">{oneUnitValue !== null ? <CountUp end={oneUnitValue} decimals={2} duration={2} separator="." decimal="," /> : '—'}</span>
                </div>

                {/* graficos  */}
                <div className="w-full flex flex-col items-center justify-center  ">
                    <div className="my-10">
                        <h1 className="text-2xl font-bold text-center ">Valores registrados nos últimos 5 dias.</h1>
                        <h2 className="text-sm  text-gray-700 dark:text-gray-300">Histórico de variação</h2>
                    </div>

                    <div className="gap-8 lg:flex items-center justify-evenly w-full">
                        <div className=" max-w-[800px] flex-1 shadow-xl ">
                            <LineGraphic moedaFrom={moedaFrom} moedaTo={moedaTo} />
                        </div>
                        <div className=" lg:w-72 h-[243px] py-5 lg:border rounded-xl lg:shadow-xl  flex flex-col items-center justify-evenly">
                            <p>Média da moeda:</p>
                            <p className="text-6xl font-semibold">{average !== null ? <CountUp end={average} decimals={2} duration={2} separator="." decimal="," /> : '—'}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-2 w-full gap-4 h-60 flex flex-col items-center justify-evenly  ">
                    <h4 className="flex flex-col h-24 justify-evenly font-semibold text-2xl">
                        Desempenho da moeda:
                        <span
                            className={`text-4xl font-semibold ${
                                performance !== null ? (performance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400') : 'text-gray-400'
                            }`}
                        >
                            {performance !== null ? <CountUp end={performance} decimals={2} duration={1} prefix={performance >= 0 ? '+' : ''} suffix="%" decimal="," separator="." /> : '—'}
                        </span>
                    </h4>

                    <div className="w-full flex items-center justify-evenly ">
                        <p className="flex-1 font-semibold text-xl flex flex-col h-24 justify-evenly border-r border-gray-300/20 ">
                            Valor mais baixo:{' '}
                            <span className="text-red-600/80 dark:text-red-400/80 text-4xl"> {min !== null ? <CountUp end={min} decimals={2} duration={1} decimal="," separator="." /> : '—'}</span>
                        </p>
                        <p className="flex-1 font-semibold text-xl flex flex-col h-24 justify-evenly ">
                            Valor mais alto:{' '}
                            <span className="text-green-600 dark:text-green-400 text-4xl">{max !== null ? <CountUp end={max} decimals={2} duration={1} decimal="," separator="." /> : '—'}</span>
                        </p>
                    </div>
                </div>

                <div className="text-gray-600 my-2">fonte das informações: frankfurtherAPI </div>
            </div>

            <Footer />
        </div>
    );
}
