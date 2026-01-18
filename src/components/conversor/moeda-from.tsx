import { SelectMoedaFrom } from '@/components/selectMoeda/select-moeda-from';
import { Input } from '@/components/ui/input';
import { Moedas } from '@/types/Moedas';
import { useState } from 'react';

export default function MoedaFrom() {
    const [moedaFrom, setMoedaFrom] = useState('BRL');

    return (
        <div className=" border rounded-xl flex flex-col gap-8 p-2 justify-center items-center mt-6  w-full ">
            <div className="flex   justify-center items-center gap-2 w-full ">
                <h4 className="font-semibold text-2xl">Valor em </h4>
                <SelectMoedaFrom value={moedaFrom} onChangeAction={setMoedaFrom} />
            </div>
            <div className="flex items-center justify-center  w-full">
                <span className="mr-2 text-xs font-semibold">{moedaFrom}: </span>
                <Input type="number" placeholder="0,00" className="w-[350px] h-10  " />
            </div>
        </div>
    );
}
