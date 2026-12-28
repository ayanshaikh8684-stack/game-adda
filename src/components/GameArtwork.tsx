import {
  CricketArt,
  FruitCutArt,
  LudoKheloArt,
  SheepBattleArt,
} from './artwork/ClassicGamesArt';
import {
  ChickenCrossArt,
  NutsAndBoltsArt,
  PowerWashCleanArt,
  SnakeArenaArt,
} from './artwork/NewGamesArt';

interface GameArtworkProps {
  gameId: string;
}

export function GameArtwork({ gameId }: GameArtworkProps) {
  switch (gameId) {
    case 'fruit-cut':
      return <FruitCutArt />;
    case 'ludo-khelo':
      return <LudoKheloArt />;
    case 'sheep-battle':
      return <SheepBattleArt />;
    case 'cricket':
      return <CricketArt />;
    case 'power-wash-clean':
      return <PowerWashCleanArt />;
    case 'nuts-and-bolts':
      return <NutsAndBoltsArt />;
    case 'snake-arena':
      return <SnakeArenaArt />;
    case 'chicken-cross':
      return <ChickenCrossArt />;
    default:
      return null;
  }
}
