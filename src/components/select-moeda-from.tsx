'use client';

import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Moedas } from '@/types/Moedas';

type SelectMoedaFromProps = {
    value: string;
    onChangeAction: (value: string) => void;
};
export function SelectMoedaFrom({ value, onChangeAction }: SelectMoedaFromProps) {
    return (
        <Select value={value} onValueChange={onChangeAction}>
            <SelectTrigger className="-ml-6 w-[100%] font-bold text-xl">
                <SelectValue placeholder="" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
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
