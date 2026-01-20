import CountUp from 'react-countup';
import { useOneUnitValue } from '../../app/hook/useOneUnitValue';
import { useOneUnitValueInverse } from '../../app/hook/useOneUnitValueInverse';

type MoedaValueProps = {
    moedaTo: string;
    moedaFrom: string;
};

export const MoedaValue = ({ moedaTo, moedaFrom }: MoedaValueProps) => {
    const { oneUnitValue } = useOneUnitValue(moedaFrom, moedaTo);
    const { oneUnitValueInverse } = useOneUnitValueInverse(moedaTo, moedaFrom);
    return (
        <div className="  flex items-center border shadow-lg dark:shadow-neutral-800/30 rounded-xl  py-4 justify-evenly w-[90%] max-w-[900px] mx-auto mt-8 mb-10 lg:mb-0 ">
            <div className="border-r flex-1">
                <h2 className=" text-sm sm:text-xl font-bold mb-2  ">
                    Valor de 1 {moedaTo} em {moedaFrom}
                </h2>
                <p className="text-4xl sm:text-6xl font-bold text-[#EAB308]">{oneUnitValue !== null ? <CountUp end={oneUnitValue} decimals={2} duration={2} separator="." decimal="," /> : '—'}</p>
            </div>
            <div className="flex-1 ">
                <h2 className="text-sm sm:text-xl font-bold mb-2 ">
                    Valor de 1 {moedaFrom} em {moedaTo}
                </h2>
                <p className="text-4xl sm:text-6xl font-bold text-[#EAB308]">
                    {oneUnitValueInverse !== null ? <CountUp end={oneUnitValueInverse} decimals={2} duration={2} separator="." decimal="," /> : '—'}
                </p>
            </div>
        </div>
    );
};
