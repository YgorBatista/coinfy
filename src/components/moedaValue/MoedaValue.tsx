import CountUp from 'react-countup';
import { useOneUnitValue } from '../../app/hook/useOneUnitValue';

type MoedaValueProps = {
    moedaTo: string;
    moedaFrom: string;
};

export const MoedaValue = ({ moedaTo, moedaFrom }: MoedaValueProps) => {
    const { oneUnitValue } = useOneUnitValue(moedaFrom, moedaTo);
    return (
        <div>
            <h2 className="text-xl font-bold mb-2 ">
                Valor de 1 {moedaTo} em {moedaFrom}
            </h2>
            <span className="text-6xl font-bold text-[#EAB308]">{oneUnitValue !== null ? <CountUp end={oneUnitValue} decimals={2} duration={2} separator="." decimal="," /> : '—'}</span>
        </div>
    );
};
