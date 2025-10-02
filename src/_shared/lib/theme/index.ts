import { createTheme, mergeThemeOverrides } from "@mantine/core";
import { componentsThemes } from './components';

const baseTheme = createTheme({});
const theme = mergeThemeOverrides(baseTheme, ...Object.values(componentsThemes));
export default theme;