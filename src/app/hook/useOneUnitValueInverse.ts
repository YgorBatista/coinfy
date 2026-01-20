import { useState, useEffect } from 'react';
import { getOneUnitValueInverse } from '@/services/api';

export function useOneUnitValueInverse(moedaFrom: string, moedaTo: string) {
    const [oneUnitValueInverse, setOneUnitValueInverse] = useState<number | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // cancelamento da requisicao para evitar bugs de memoria se o componente for desmontado antes da requisicao terminar
        let cancelled = false;
        const fetchValue = async () => {
            if (!moedaFrom || !moedaTo) return;
            setLoading(true);
            setError(null);
            try {
                // busca o valor de 1 unidade da moedaTo em moedaFrom atraves da funcao getOneUnitValue que é definida em services/api.ts
                const value = await getOneUnitValueInverse(moedaTo, moedaFrom);
                if (!cancelled) {
                    setOneUnitValueInverse(value);
                }
            } catch (err) {
                if (!cancelled) {
                    setError('Erro ao buscar o valor da unidade');
                    console.error(err);
                }
            }         };

        fetchValue();

        return () => {
            cancelled = true;
        };
    }, [moedaFrom, moedaTo]);

    return { oneUnitValueInverse, loading, error };
}