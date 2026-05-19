import { useUserStore } from '../store/useUserStore';
import { DARK_COLORS, LIGHT_COLORS, ColorTheme } from '../constants/colors';

export const useTheme = (): ColorTheme => {
  const user = useUserStore((s) => s.user);
  return user?.theme === 'light' ? LIGHT_COLORS : DARK_COLORS;
};

export const useIsDark = (): boolean => {
  const user = useUserStore((s) => s.user);
  return user?.theme !== 'light';
};
