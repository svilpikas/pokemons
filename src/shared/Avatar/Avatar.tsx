import { StyledImage } from './Avatar.styles';
import pokeball from '/images/pokeball.png';

interface AvatarProps {
  url?: string | null;
  name?: string;
  size?: 'small' | 'big';
}

export const Avatar = ({ url, name, size = 'small' }: AvatarProps) => {
  return <StyledImage src={url ?? pokeball} alt={name || 'pokemon'} $size={size} />;
};
