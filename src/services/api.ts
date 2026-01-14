import axios from 'axios';


const url = 'https://api.frankfurter.app/';

 const conversionUrl =  ( moedaFrom:string, moedaTo:string, amount:number ) => {
    return `https://api.frankfurter.app/latest?amount=${amount}&from=${moedaFrom}&to=${moedaTo}`;
}


export const historicalValuesUrl = (moedaFrom:string, moedaTo:string , dates:string[]) => {
    return `https://api.frankfurter.app/${dates[0]}..${dates[dates.length - 1]}?from=${moedaFrom}&to=${moedaTo}`;


}

export const fetchConversion = async (moedaFrom:string, moedaTo:string, amount:number ) => {
    try{
        const response = await axios(conversionUrl(moedaFrom, moedaTo ,amount));
        return response.data
    
}catch(error){
    console.error('Erro ao buscar dados', error);
    return error;
}

}

export const getOneUnitValue = async (
  moedaFrom: string,
  moedaTo: string
): Promise<number> => {
  const response = await fetch(
    `https://api.frankfurter.app/latest?amount=1&from=${moedaFrom}&to=${moedaTo}`
  );

  const data = await response.json();

  return data.rates[moedaTo];
};


export const fetchHistoricalValues = async (moedaFrom:string, moedaTo:string, date:string[]) => {
    try{
        const response = await axios.get(historicalValuesUrl(moedaFrom, moedaTo, date));
        return response.data
        

    }catch(error){
        console.error('Erro ao buscar dados', error);
        throw error;
    }
}
