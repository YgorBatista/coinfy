'use client';

import { Input } from '@/components/ui/input';
import { SelectMoedaFrom } from '@/components/select-moeda-from';
import { SelectMoedaTo } from '@/components/select-moeda-to';
import { fetchConversion } from '@/services/api';
import { useEffect, useRef, useState } from 'react';

type Props = {
    moedaFrom: string;
    setMoedaFromAction: (v: string) => void;
    moedaTo: string;
    setMoedaToAction: (v: string) => void;
};

export default function Conversor({ moedaFrom, setMoedaFromAction, moedaTo, setMoedaToAction }: Props) {
    const [valueFrom, setValueFrom] = useState('');
    const [valueTo, setValueTo] = useState('');

    const [activeInput, setActiveInput] = useState<'from' | 'to'>('from');

    const convert = async (from: string, to: string, amount: number, target: 'from' | 'to') => {
        if (!amount) {
            if (target === 'to') setValueTo('');
            else setValueFrom('');
            return;
        }

        try {
            const data = await fetchConversion(from, to, amount);
            const rate = data?.rates?.[to];
            if (rate !== undefined) {
                const formatted = String(Number(rate).toFixed(2));
                if (target === 'to') setValueTo(formatted);
                else setValueFrom(formatted);
            }
        } catch (error) {
            console.error('Erro na conversão', error);
        }
    };

    const hadleChangeFrom = (newValue: string) => {
        if (newValue === moedaTo) {
            setMoedaToAction(moedaFrom);
        }
        setMoedaFromAction(newValue);
    };

    const hadleChangeTo = (newValue: string) => {
        if (newValue === moedaFrom) {
            setMoedaFromAction(moedaTo);
        }
        setMoedaToAction(newValue);
    };

    // when user types in the active input, convert to the other
    useEffect(() => {
        const handler = setTimeout(() => {
            if (activeInput === 'from') {
                const amount = parseFloat(valueFrom.replace(',', '.')) || 0;
                convert(moedaFrom, moedaTo, amount, 'to');
            } else {
                const amount = parseFloat(valueTo.replace(',', '.')) || 0;
                convert(moedaTo, moedaFrom, amount, 'from');
            }
        }, 300);

        return () => clearTimeout(handler);
    }, [valueFrom, valueTo, moedaFrom, moedaTo, activeInput]);

    // when selects change, recalc based on active input
    useEffect(() => {
        if (activeInput === 'from') {
            const amount = parseFloat(valueFrom.replace(',', '.')) || 0;
            convert(moedaFrom, moedaTo, amount, 'to');
        } else {
            const amount = parseFloat(valueTo.replace(',', '.')) || 0;
            convert(moedaTo, moedaFrom, amount, 'from');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [moedaFrom, moedaTo]);

    return (
        <div className="w-full lg:flex gap-2 px-4">
            <div className=" border rounded-xl flex flex-col gap-8 p-4 justify-center items-center mt-6  flex-1 ">
                <div className="flex   justify-center items-center gap-2 w-full ">
                    <h4 className="font-semibold text-2xl">Valor em </h4>
                    <SelectMoedaFrom value={moedaFrom} onChangeAction={hadleChangeFrom} />
                </div>
                <div className="flex items-end justify-center  w-full h-16 ">
                    <span className="mr-2 py-2 text-xs font-semibold">{moedaFrom}: </span>
                    <Input
                        type="number"
                        placeholder="0,00"
                        className="w-[350px] h-16 font-black  text-2xl "
                        value={valueFrom}
                        onFocus={() => setActiveInput('from')}
                        onChange={e => setValueFrom(e.target.value)}
                        readOnly={activeInput === 'to'}
                    />
                </div>
            </div>

            <div className=" border rounded-xl flex flex-col gap-8  p-4 justify-center items-center mt-6  flex-1 ">
                <div className="flex  justify-center items-center gap-2 w-full ">
                    <h4 className="font-semibold text-2xl">Valor em </h4>
                    <SelectMoedaTo value={moedaTo} onChangeAction={hadleChangeTo} />
                </div>
                <div className="flex items-end justify-center  w-full h-16">
                    <span className="mr-2 py-2 text-xs font-semibold">{moedaTo}: </span>
                    <Input
                        type="number"
                        placeholder="0,00"
                        className="w-[350px] h-16 font-black text-2xl"
                        value={valueTo}
                        onFocus={() => setActiveInput('to')}
                        onChange={e => setValueTo(e.target.value)}
                        readOnly={activeInput === 'from'}
                    />
                </div>
            </div>
        </div>
    );
}
