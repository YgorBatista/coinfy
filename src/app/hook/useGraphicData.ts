import axios from "axios";
import { useEffect, useState } from "react"

const isWeekDay = (date: Date) => {
    // tirar o sab e o dom 
    const day = date.getDay();
    return day !== 0 && day !== 6;
};

// type para a resposta da api 
type ExchangeRatesResponse = {
    rates: {
        [date: string]: {
            [currency: string]: number;
        };
    };
};



export function useGraphicData(from: string, to: string) {
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [exchangeRates, setExchangeRates] = useState<{ date: string; value: number }[] | null>(null);

    useEffect(() => {
        // cancelamento da requisicao para evitar bugs de memoria se o componente for desmontado antes da requisicao terminar
        let cancelled = false;
        const fetchData = async () => {
            if (!from || !to) return;
            setLoading(true);
            setError(null);

            try {
                const dates: string[] = [];
                const today = new Date();
                let i = 0;

                // o while funciona da seguinte forma: enquanto o array dates tiver menos de 5 elementos, ele continua adicionando datas validas (dias uteis) ao array
                while (dates.length < 5 && i < 14 ) {
                    const pastDate = new Date(today);
                    pastDate.setDate(today.getDate() - i);
                    if (isWeekDay(pastDate)) {
                        dates.push(pastDate.toISOString().split('T')[0]);
                    }
                    i++;
                }

                if (!dates.length) {
                    setExchangeRates([]);
                    setLoading(false);
                    return;
                }

                const start = dates[dates.length - 1];
                const end = dates[0];

                const url = `https://api.frankfurter.app/${start}..${end}?from=${from}&to=${to}`;

                const res = await axios.get<ExchangeRatesResponse>(url);

                // se os dados sao validos retorna os dados formatados  
                if (res.data && res.data.rates) {
                    const formattedData = dates
                        .map(date => {
                            const dayRates = res.data.rates[date];
                            const value = dayRates ? dayRates[to] : undefined;
                            return value !== undefined ? { date, value } : null;
                        })
                        .filter((v): v is { date: string; value: number } => v !== null)
                        .reverse(); // ordenar do mais antigo para o mais recente

                    if (!cancelled) {
                        setTimeout(() => setExchangeRates(formattedData), 500);
                    }
                } else {
                    setError('Os dados retornados não são válidos.');
                }
            } catch (err) {
                setError('Não foi possível buscar os dados');
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        fetchData();

        return () => {
            cancelled = true;
        };
    }, [from, to]);

    return { data: exchangeRates, loading, error } as const;
}
