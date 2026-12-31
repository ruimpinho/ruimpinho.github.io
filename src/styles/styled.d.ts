import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    title: string;

    colors: {
      primary: string;
      secondary: string;
      background: string;
      panel: string;
      surface: string;
      text: string;
      textSecondary: string;
      border: string;
      dots: string;
      accent: string;
      link: string;
    }
  }
}