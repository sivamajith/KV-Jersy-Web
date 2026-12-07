import { createTheme } from '@mui/material/styles';
import royalBg from './assets/royal-bg.svg';

/**
 * 2-Color Mixed Royal Theme:
 * 1. Imperial Royal Purple (#0D051A / #1B0C35 / #2B1452)
 * 2. Champagne Royal Gold  (#FAEAAC / #E2B94B / #A87F1D)
 */
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#E2B94B',
      light: '#FAEAAC',
      dark: '#A87F1D',
      contrastText: '#110724',
    },
    secondary: {
      main: '#F3D67B',
      light: '#FDF3CC',
      dark: '#B58B24',
      contrastText: '#110724',
    },
    background: {
      default: '#0D051A',
      paper: '#1B0C35',
    },
    text: {
      primary: '#FAF7F0',
      secondary: '#D2C7E5',
    },
    success: {
      main: '#E2B94B',
      contrastText: '#110724',
    },
    error: {
      main: '#FB7185',
    },
    divider: 'rgba(226, 185, 75, 0.22)',
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    h1: {
      fontFamily: '"Cinzel", "Outfit", serif',
      fontWeight: 800,
      letterSpacing: '0.02em',
    },
    h2: {
      fontFamily: '"Cinzel", "Outfit", serif',
      fontWeight: 800,
      letterSpacing: '0.02em',
    },
    h3: {
      fontFamily: '"Cinzel", "Outfit", serif',
      fontWeight: 800,
      letterSpacing: '0.015em',
    },
    h4: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 800,
      letterSpacing: '-0.01em',
    },
    h5: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 700,
    },
    h6: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 700,
    },
    button: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 700,
      textTransform: 'none',
      letterSpacing: '0.025em',
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*, *::before, *::after': {
          boxSizing: 'border-box',
        },
        body: {
          backgroundColor: '#0D051A',
          backgroundImage: `linear-gradient(180deg, rgba(13, 5, 26, 0.48) 0%, rgba(27, 12, 53, 0.62) 100%), url("${royalBg}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
          overflowX: 'hidden',
          '@media (max-width: 899px)': {
            backgroundAttachment: 'scroll',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage:
            'linear-gradient(145deg, rgba(43, 20, 82, 0.84) 0%, rgba(19, 8, 38, 0.92) 68%, rgba(226, 185, 75, 0.12) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(226, 185, 75, 0.3)',
          boxShadow:
            '0 24px 52px -14px rgba(5, 2, 12, 0.82), inset 0 1px 0 rgba(250, 234, 172, 0.16)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '10px 20px',
          transition: 'all 0.2s ease',
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #FAEAAC 0%, #E2B94B 52%, #A87F1D 100%)',
          color: '#110724',
          boxShadow: '0 10px 26px -6px rgba(226, 185, 75, 0.52)',
          '&:hover': {
            background: 'linear-gradient(135deg, #FDF3CC 0%, #F3D67B 52%, #E2B94B 100%)',
            boxShadow: '0 14px 32px -6px rgba(250, 234, 172, 0.65)',
            transform: 'translateY(-1px)',
          },
        },
        outlinedPrimary: {
          borderColor: 'rgba(226, 185, 75, 0.55)',
          color: '#FAEAAC',
          '&:hover': {
            borderColor: '#FAEAAC',
            backgroundColor: 'rgba(226, 185, 75, 0.12)',
          },
        },
        outlinedSecondary: {
          borderColor: 'rgba(243, 214, 123, 0.48)',
          color: '#F3D67B',
          '&:hover': {
            borderColor: '#FAEAAC',
            backgroundColor: 'rgba(243, 214, 123, 0.12)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 700,
        },
        filledPrimary: {
          background: 'linear-gradient(135deg, #FAEAAC 0%, #E2B94B 100%)',
          color: '#110724',
        },
        filledSecondary: {
          background: 'linear-gradient(135deg, #F3D67B 0%, #C69C32 100%)',
          color: '#110724',
        },
        outlined: {
          borderColor: 'rgba(226, 185, 75, 0.36)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: 'rgba(13, 5, 26, 0.72)',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
          '& fieldset': {
            borderColor: 'rgba(226, 185, 75, 0.28)',
          },
          '&:hover fieldset': {
            borderColor: 'rgba(250, 234, 172, 0.65)',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#E2B94B',
            boxShadow: '0 0 0 3px rgba(226, 185, 75, 0.14)',
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundImage:
            'linear-gradient(145deg, rgba(43, 20, 82, 0.97) 0%, rgba(15, 6, 32, 0.99) 75%, rgba(226, 185, 75, 0.08) 100%)',
          border: '1px solid rgba(226, 185, 75, 0.38)',
          boxShadow: '0 28px 64px rgba(5, 2, 12, 0.9)',
        },
      },
    },
  },
});

export default theme;
