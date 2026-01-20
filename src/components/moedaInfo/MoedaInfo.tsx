import CountUp from 'react-countup';

type MoedaInfoProps = {
    data: { date: string; value: number }[] | null;
};
export const MoedaInfo = ({ data }: MoedaInfoProps) => {
    const rates = data && data.length ? data.map(d => d.value) : [];
    const performance = rates.length ? ((rates[rates.length - 1] - rates[0]) / Math.abs(rates[0])) * 100 : null;
    const min = rates.length ? Math.min(...rates) : null;
    const max = rates.length ? Math.max(...rates) : null;

    return (
        <div className=" w-full h-56 flex flex-col items-center justify-evenly  ">
            <h4 className="font-semibold text-2xl">Desempenho da moeda:</h4>
            <span className={`text-5xl   font-semibold ${performance !== null ? (performance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400') : 'text-gray-400'}`}>
                {performance !== null ? <CountUp end={performance} decimals={2} duration={1} prefix={performance >= 0 ? '+' : ''} suffix="%" decimal="," separator="." /> : '—'}
            </span>
            <div className="w-full flex border shadow-lg dark:shadow-neutral-800/30 mt-6 rounded-xl py-4 max-w-[90%] md:max-w-[700px] items-center justify-evenly ">
                <div className="flex-1 font-semibold text-xl flex flex-col h-20 justify-evenly border-r border-gray-500/20 dark:border-gray-300/20 ">
                    <p className="text-lg">Valor mais baixo:</p>
                    <span className="text-red-600/80 dark:text-red-400/80 text-4xl"> {min !== null ? <CountUp end={min} decimals={2} duration={1} decimal="," separator="." /> : '—'}</span>
                </div>
                <div className="flex-1 font-semibold text-xl flex flex-col h-20 justify-evenly ">
                    <p className="text-lg">Valor mais alto:</p>
                    <span className="text-green-600 dark:text-green-400 text-4xl">{max !== null ? <CountUp end={max} decimals={2} duration={1} decimal="," separator="." /> : '—'}</span>
                </div>
            </div>
        </div>
    );
};
