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
                <h1 className="text-2xl font-bold text-center ">Valores registrados nos últimos 5 dias.</h1>
                <h2 className="text-sm  text-gray-700  dark:text-gray-300">Histórico de variação</h2>
            </div>

            <div className="gap-8  lg:flex items-center justify-evenly w-full">
                <div className=" lg:border  rounded-xl max-w-[800px] flex-1 shadow-xl ">
                    <LineGraphic moedaFrom={moedaFrom} moedaTo={moedaTo} />
                </div>
                <div className=" lg:w-72 h-[243px] py-5 lg:border rounded-xl lg:shadow-xl  flex flex-col items-center justify-evenly">
                    <p>Média da moeda:</p>
                    <p className="text-6xl font-semibold">{average !== null ? <CountUp end={average} decimals={2} duration={2} separator="." decimal="," /> : '—'}</p>
                </div>
            </div>
        </div>
    );
};
