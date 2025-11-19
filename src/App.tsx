import { Route, Routes } from 'react-router-dom';

import { PokemonDetail } from './containers/PokemonDetail/PokemonDetail.tsx';
import { PokemonsList } from './containers/PokemonsList/PokemonsList.tsx';
import { AlertProvider } from './context/AlertContext/AlertContext.tsx';
import { PokemonsProvider } from './context/PokemonContext/PokemonContext.tsx';

const App = () => {
  return (
    <AlertProvider>
      <PokemonsProvider>
        <Routes>
          <Route path="/" element={<PokemonsList />} />
          <Route path="/pokemon/:name" element={<PokemonDetail />} />
        </Routes>
      </PokemonsProvider>
    </AlertProvider>
  );
};

export default App;
