import { useQuery } from '@tanstack/react-query'

const getCryptoNumber = async (): Promise<number> => {

    // throw 'No se pudo obtener el número';

    const resp = await fetch(
        'https://www.random.org/integers/?num=1&min=1&max=500&col=1&base=10&format=plain&rnd=new'
    ).then(res => res.json())

    return Number(resp);
}

export const useRandom = () => {

    const randomQuery = useQuery({
        queryKey: ['randomNumber'],
        queryFn: getCryptoNumber,
        // staleTime: 1000 * 5,
        // retry: false,
        // refetchOnWindowFocus: false
    })


    return {
        randomQuery
    }
}
