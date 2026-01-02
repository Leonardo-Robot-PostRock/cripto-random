import './App.css';
import { useQuery } from '@tanstack/react-query';
import { RandomNumber } from './components/RandomNumber';

const getCryptoNumber = async (): Promise<number> => {

  // throw 'No se pudo obtener el número';

  const resp = await fetch(
    'https://www.random.org/integers/?num=1&min=1&max=500&col=1&base=10&format=plain&rnd=new'
  ).then(res => res.json())

  return Number(resp);
}

function App() {
  const { isLoading, data: number, error, refetch, isRefetching } = useQuery({
    queryKey: ['randomNumber'],
    queryFn: getCryptoNumber,
    // staleTime: 1000 * 5,
    // retry: false,
    // refetchOnWindowFocus: false
  })


  return (
    <>
      {isRefetching ? <h1>Cargando</h1> : <h1>Número: {number}</h1>}

      {/* <RandomNumber /> */}

      <div>{JSON.stringify(error)}</div>

      <button disabled={isLoading} onClick={() => refetch()}>Nuevo número</button>
    </>
  )
}

export default App
