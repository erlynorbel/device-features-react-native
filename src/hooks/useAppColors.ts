import { COLORS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export function useAppColors() {
  const { theme } = useTheme();
  return COLORS[theme];
}
