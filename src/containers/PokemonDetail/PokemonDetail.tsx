import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import ArrowLeftLine from '@rsuite/icons/ArrowLeftLine';
import { Button, Loader, Progress } from 'rsuite';

import { usePokemons } from '../../context/PokemonContext/PokemonContext.tsx';
import type { Pokemon } from '../../models/pokemon.model.ts';
import { pokemonsService } from '../../services/pokemonsService.ts';
import { Avatar } from '../../shared/Avatar/Avatar.tsx';
import { TypesRenderer } from '../PokemonsList/components/TypesRenderer/TypesRenderer.tsx';
import {
  BasicInfoContainer,
  Container,
  Content,
  ErrorContainer,
  Header,
  ImageSection,
  InfoSection,
  SectionTitle,
  StatBarContainer,
  StatName,
  StatRow,
  StatValue,
  StatsList,
  StyledAbilityBadge,
  TagContainer,
  Title,
} from './PokemonDetail.styles.tsx';

export const PokemonDetail = () => {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { getPokemonByName } = usePokemons();

  const fetchPokemon = async () => {
    if (!name) return;

    const pokemon = getPokemonByName(name);

    if (pokemon) {
      setPokemon(pokemon);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const { data } = await pokemonsService.getPokemonByName(name);
      setPokemon(data);
    } catch (err) {
      setError('Failed to load pokemon details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, [name]);

  if (loading) {
    return <Loader center content="Loading..." size="lg" />;
  }

  if (error || !pokemon) {
    return (
      <Container>
        <Button appearance="subtle" onClick={() => navigate('/')} startIcon={<ArrowLeftLine />}>
          Back to List
        </Button>
        <ErrorContainer>
          <h2>{error || 'Pokemon not found'}</h2>
        </ErrorContainer>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Button appearance="subtle" onClick={() => navigate('/')} startIcon={<ArrowLeftLine />}>
          Back to List
        </Button>
        <Title>
          {pokemon.name.replace('-', ' ')} #{pokemon.id}
        </Title>
      </Header>

      <Content>
        <ImageSection>
          <Avatar
            url={pokemon.sprites.other?.['official-artwork'].front_default || pokemon.sprites.front_default}
            name={pokemon.name}
            size="big"
          />
        </ImageSection>

        <InfoSection>
          <div>
            <SectionTitle>Types</SectionTitle>
            <TypesRenderer types={pokemon.types} />
          </div>

          <div>
            <SectionTitle>Abilities</SectionTitle>
            <TagContainer>
              {pokemon.abilities.map((ability, index) => (
                <StyledAbilityBadge key={index} color="cyan" content={ability.ability.name.replace('-', ' ')} />
              ))}
            </TagContainer>
          </div>

          <div>
            <SectionTitle>Stats</SectionTitle>
            <StatsList>
              {pokemon.stats.map((stat, index) => (
                <StatRow key={index}>
                  <StatName>{stat.stat.name.replace('-', ' ')}</StatName>
                  <StatBarContainer>
                    <Progress.Line percent={Math.min(stat.base_stat, 100)} showInfo={false} strokeColor="#ffc107" />
                    <StatValue>{stat.base_stat}</StatValue>
                  </StatBarContainer>
                </StatRow>
              ))}
            </StatsList>
          </div>

          <div>
            <SectionTitle>Basic Info</SectionTitle>
            <BasicInfoContainer>
              <div>
                <strong>Height:</strong> {pokemon.height / 10} m
              </div>
              <div>
                <strong>Weight:</strong> {pokemon.weight / 10} kg
              </div>
              <div>
                <strong>Base Exp:</strong> {pokemon.base_experience}
              </div>
            </BasicInfoContainer>
          </div>
        </InfoSection>
      </Content>
    </Container>
  );
};
