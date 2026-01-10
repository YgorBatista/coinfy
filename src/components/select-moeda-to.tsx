'use client';

import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Moedas } from '@/types/Moedas';

type SelectMoedaFromProps = {
    value: string;
    onChangeAction: (value: string) => void;
};
export function SelectMoedaTo({ value, onChangeAction }: SelectMoedaFromProps) {
    return (
        <Select value={value} onValueChange={onChangeAction}>
            <SelectTrigger className="w-[280px] text-xl font-bold">
                <SelectValue placeholder="escolha uma moeda" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Moedas</SelectLabel>
                    {Object.entries(Moedas).map(([code, name]) => (
                        <SelectItem key={code} value={code}>
                            {name}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}
