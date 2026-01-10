'use client';

import { ToggleTheme } from '@/components/ui/toggleTheme';
import { LineGraphic } from './chart/LineGraphic';
import Conversor from './conversor/Conversor';
import { useState } from 'react';
import { useGraphicData } from './hook/GraphicData';
import CountUp from 'react-countup';
import { Footer } from '@/components/bases/Footer';
import { Header } from '@/components/bases/Header';

export default function Home() {
    const [moedaFrom, setMoedaFrom] = useState('BRL');
    const [moedaTo, setMoedaTo] = useState('USD');
    const { data } = useGraphicData(moedaFrom, moedaTo);

    const rates = data && data.length ? data.map(d => d.value) : [];

    const average = rates.length ? rates.reduce((s, v) => s + v, 0) / rates.length : null;
    const min = rates.length ? Math.min(...rates) : null;
    const max = rates.length ? Math.max(...rates) : null;
    const performance = rates.length ? ((rates[rates.length - 1] - rates[0]) / Math.abs(rates[0])) * 100 : null;

    return (
        <div className="flex flex-col justify-between  items-center justify-items-center min-h-screen   font-[family-name:var(--font-geist-sans)] container mx-auto">
            <Header />

            <div className=" border flex-1 w-full flex flex-col items-center justify-between text-center ">
                <div className="mt-4">
                    <h1 className="text-2xl mt-2 font-bold text-center">Conversor de moedas </h1>
                    <h2 className="text-sm px-4 mt-2 text-gray-300"> Veja quanto um valor representa em outras moedas usando taxas atualizadas.</h2>
                </div>

                <Conversor moedaFrom={moedaFrom} setMoedaFromAction={setMoedaFrom} moedaTo={moedaTo} setMoedaToAction={setMoedaTo} />
                {/* graficos  */}
                <div className="my-10 w-full flex flex-col items-center justify-center ">
                    <div className="my-10">
                        <h1 className="text-2xl mt-2 font-bold text-center">Histórico de variação</h1>
                        <h2 className="text-sm px-4 mt-2 text-gray-300">Valores registrados nos últimos 5 dias.</h2>
                    </div>

                    <div className="gap-8  lg:flex items-center justify-between w-full">
                        <div className=" flex-1 flex items-center justify-center">
                            <LineGraphic moedaFrom={moedaFrom} moedaTo={moedaTo} />
                        </div>
                        <div className=" lg:w-72 h-[243px] -mt-9 py-5  flex flex-col items-center justify-evenly">
                            <p>Média da moeda:</p>
                            <p className="text-6xl font-semibold">{average !== null ? <CountUp end={average} decimals={2} duration={2} separator="." decimal="," /> : '—'}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-10 w-full gap-4 h-60 flex flex-col items-center justify-evenly  ">
                    <h4 className="flex flex-col h-32 justify-evenly font-semibold text-2xl">
                        Desempenho da moeda nos últimos 5 dias:
                        <span className={`text-4xl font-semibold ${performance !== null ? (performance >= 0 ? 'text-green-400' : 'text-red-400') : 'text-gray-400'}`}>
                            {performance !== null ? <CountUp end={performance} decimals={2} duration={1} prefix={performance >= 0 ? '+' : ''} suffix="%" decimal="," separator="." /> : '—'}
                        </span>
                    </h4>

                    <div className="w-full flex items-center justify-evenly mt-4">
                        <p className="flex-1 font-semibold text-xl flex flex-col h-32 justify-evenly border-r border-gray-300/20 ">
                            Valor mais baixo da moeda:{' '}
                            <span className="text-red-400/80 text-4xl"> {min !== null ? <CountUp end={min} decimals={2} duration={1} decimal="," separator="." /> : '—'}</span>
                        </p>
                        <p className="flex-1 font-semibold text-xl flex flex-col h-32 justify-evenly ">
                            Valor mais alto da moeda: <span className="text-green-400 text-4xl">{max !== null ? <CountUp end={max} decimals={2} duration={1} decimal="," separator="." /> : '—'}</span>
                        </p>
                    </div>
                </div>

                <div className="text-gray-600 mb-4 mt-10">fonte das informações: frankfurtherAPI </div>
            </div>

            <Footer />
        </div>
    );
}
