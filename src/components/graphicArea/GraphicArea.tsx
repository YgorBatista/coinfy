import { LineGraphic } from '@/components/chart/LineGraphic';
import { useGraphicData } from '@/app/hook/useGraphicData';
import CountUp from 'react-countup';

type LineAreaProps = {
    moedaFrom: string;
    moedaTo: string;
};
export const GraphicArea = ({ moedaFrom, moedaTo }: LineAreaProps) => {
    const { data } = useGraphicData(moedaFrom, moedaTo);
    const rates = data && data.length ? data.map(d => d.value) : [];

    // a media dos valores utilizando o reduce onde ele soma todos os valores e divide pela quantidade de valores
    const average = rates.length ? rates.reduce((a, b) => a + b, 0) / rates.length : null;

    return (
        <div className="w-full flex flex-col items-center justify-center  ">
            <div className="my-10">
                <h1 className="text-xl md:text-2xl font-bold text-center ">Valores registrados nos últimos 5 dias.</h1>
                <h2 className="text-sm  text-gray-700  dark:text-gray-300">Histórico de variação</h2>
            </div>

            <div className="gap-8  lg:flex items-center justify-evenly w-full  lg:border  rounded-xl max-w-[800px] flex-1 shadow-xl dark:shadow-neutral-800/30 dark:border">
                <LineGraphic moedaFrom={moedaFrom} moedaTo={moedaTo} />
            </div>
        </div>
    );
};
