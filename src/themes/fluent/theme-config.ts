import {
  body1,
  body1Strong,
  body1Stronger,
  body2,
  borderRadius,
  borderWidth,
  brandColor,
  caption1,
  caption1Strong,
  caption1Stronger,
  caption2,
  caption2Strong,
  color,
  display,
  fontFamily,
  fontSize,
  fontWeight,
  largeTitle,
  lineHeight,
  neutralColor,
  shadow,
  spacing,
  subtitle1,
  subtitle2,
  subtitle2Stronger,
  title1,
  title2,
  title3,
} from './token-helpers.js';
import type { ThemeConfiguration } from '@charm-ux/theming';

export const fluentThemeConfig: ThemeConfiguration = {
  outDir: 'dist/themes/fluent',
  helpersOutDir: 'src/themes/fluent',
  uniquePalettes: ['brand', 'neutral'],
  skipAlphaColorGeneration: true,
  lightThemeSelector: '.fluent-light',
  darkThemeSelector: '.fluent-dark',
  tokens: {
    primitives: {
      borderRadius: {
        none: '0',
        sm: '2px',
        md: '4px',
        lg: '6px',
        xl: '8px',
        circular: '10000px',
      },
      borderWidth: {
        none: '0',
        thin: '1px',
        thick: '2px',
        thicker: '3px',
        thickest: '4px',
      },
      color: {
        brand: {
          10: '#061724',
          20: '#082338',
          30: '#0A2E4A',
          40: '#0C3B5E',
          50: '#0E4775',
          60: '#0F548C',
          70: '#115EA3',
          80: '#0F6CBD',
          90: '#2886DE',
          100: '#479EF5',
          110: '#62ABF5',
          120: '#77B7F7',
          130: '#96C6FA',
          140: '#B4D6FA',
          150: '#CFE4FA',
          160: '#EBF3FC',
        },
        danger: {
          'shade-50': '#200205',
          'shade-40': '#3B0509',
          'shade-30': '#6E0811',
          'shade-20': '#960B18',
          'shade-10': '#B10E1C',
          primary: '#C50F1F',
          'tint-10': '#CC2635',
          'tint-20': '#D33F4C',
          'tint-30': '#DC626D',
          'tint-40': '#EEACB2',
          'tint-50': '#F6D1D5',
          'tint-60': '#FDF3F4',
        },
        success: {
          'shade-50': '#031403',
          'shade-40': '#052505',
          'shade-30': '#094509',
          'shade-20': '#0C5E0C',
          'shade-10': '#0E700E',
          primary: '#107C10',
          'tint-10': '#218C21',
          'tint-20': '#359B35',
          'tint-30': '#54B054',
          'tint-40': '#9FD89F',
          'tint-50': '#C9EAC9',
          'tint-60': '#F1FAF1',
        },
        warning: {
          'shade-50': '#271002',
          'shade-40': '#4A1E04',
          'shade-30': '#8A3707',
          'shade-20': '#BC4B09',
          'shade-10': '#DE590B',
          primary: '#F7630C',
          'tint-10': '#F87528',
          'tint-20': '#F98845',
          'tint-30': '#FAA06B',
          'tint-40': '#FDCFB4',
          'tint-50': '#FEE5D7',
          'tint-60': '#FFF9F5',
        },
        caution: {
          'shade-50': '#2B1A00',
          'shade-40': '#463100',
          'shade-30': '#835B00',
          'shade-20': '#B27C00',
          'shade-10': '#D39300',
          primary: '#EAA300',
          'tint-10': '#EDAD1C',
          'tint-20': '#EFB839',
          'tint-30': '#F2C661',
          'tint-40': '#F9E2AE',
          'tint-50': '#FCEFD3',
          'tint-60': '#FEFBF4',
        },
        highlight: {
          1: '#1AE0FF',
        },
        neutral: {
          0: '#000000',
          2: '#050505',
          4: '#0A0A0A',
          6: '#0F0F0F',
          8: '#141414',
          10: '#1A1A1A',
          12: '#1F1F1F',
          14: '#242424',
          16: '#202020',
          18: '#2E2E2E',
          20: '#333333',
          22: '#383838',
          24: '#3D3D3D',
          26: '#424242',
          28: '#474747',
          30: '#4D4D4D',
          32: '#525252',
          34: '#575757',
          36: '#5C5C5C',
          38: '#616161',
          40: '#666666',
          42: '#6B6B6B',
          44: '#707070',
          46: '#757575',
          48: '#7A7A7A',
          50: '#808080',
          52: '#858585',
          54: '#8A8A8A',
          56: '#8F8F8F',
          58: '#949494',
          60: '#999999',
          62: '#9E9E9E',
          64: '#A3A3A4',
          66: '#A8A8A8',
          68: '#ADADAD',
          70: '#B3B3B3',
          72: '#B8B8B8',
          74: '#BDBDBD',
          76: '#C2C2C2',
          78: '#C7C7C7',
          80: '#CCCCCC',
          82: '#D1D1D1',
          84: '#D6D6D6',
          86: '#DBDBDB',
          88: '#E0E0E0',
          90: '#E6E6E6',
          92: '#EBEBEB',
          94: '#F0F0F0',
          96: '#F5F5F5',
          98: '#FAFAFA',
          100: '#FFFFFF',
        },
      },
      containerQuery: {
        sm: '400px',
        md: '600px',
        lg: '800px',
        xl: '1000px',
      },
      duration: {
        ultraFast: '50ms',
        faster: '100ms',
        fast: '150ms',
        normal: '200ms',
        gentle: '250ms',
        slow: '300ms',
        slower: '400ms',
        ultraSlow: '500ms',
      },
      fontFamily: {
        base: `'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif`,
        numeric: `Bahnschrift, 'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif`,
        monospace: `Consolas, 'Courier New', Courier, monospace`,
      },
      fontSize: {
        base100: '10px',
        base200: '12px',
        base300: '14px',
        base400: '16px',
        base500: '20px',
        base600: '24px',
        hero700: '28px',
        hero800: '32px',
        hero900: '40px',
        hero1000: '68px',
      },
      fontWeight: {
        regular: '400',
        medium: '500',
        semiBold: '600',
        bold: '700',
      },
      lineHeight: {
        xs: '1',
        sm: '1.25',
        md: '1.5',
        lg: '2',
      },
      mediaQuery: {
        sm: '400px',
        md: '600px',
        lg: '800px',
        xl: '1000px',
      },
      shadow: {
        0: {
          light: 'none',
          dark: 'none',
        },
        2: {
          light: '0 0 2px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.14)',
          dark: '0 0 2px rgba(0,0,0,0.24), 0 1px 2px rgba(0,0,0,0.28)',
        },
        4: {
          light: '0 0 2px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.14)',
          dark: '0 0 2px rgba(0,0,0,0.24), 0 2px 4px rgba(0,0,0,0.28)',
        },
        8: {
          light: '0 0 2px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.14)',
          dark: '0 0 2px rgba(0,0,0,0.24), 0 4px 8px rgba(0,0,0,0.28)',
        },
        16: {
          light: '0 0 2px rgba(0,0,0,0.12), 0 8px 16px rgba(0,0,0,0.14)',
          dark: '0 0 2px rgba(0,0,0,0.24), 0 8px 16px rgba(0,0,0,0.28)',
        },
        28: {
          light: '0 0 8px rgba(0,0,0,0.12), 0 14px 28px rgba(0,0,0,0.14)',
          dark: '0 0 8px rgba(0,0,0,0.24), 0 14px 28px rgba(0,0,0,0.28)',
        },
        64: {
          light: '0 0 8px rgba(0,0,0,0.12), 0 32px 64px rgba(0,0,0,0.14)',
          dark: '0 0 8px rgba(0,0,0,0.24), 0 32px 64px rgba(0,0,0,0.28)',
        },
      },
      spacing: {
        none: '0px',
        xxs: '2px',
        xs: '4px',
        sNudge: '6px',
        sm: '8px',
        mNudge: '10px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        xxl: '24px',
        xxxl: '32px',
      },
      timingFunction: {
        accelerateMax: 'cubic-bezier(0.9,0.1,1,0.2)',
        accelerateMid: 'cubic-bezier(1,0,1,1)',
        accelerateMin: 'cubic-bezier(0.8,0,0.78,1)',
        decelerateMax: 'cubic-bezier(0.1,0.9,0.2,1)',
        decelerateMid: 'cubic-bezier(0,0,0,1)',
        decelerateMin: 'cubic-bezier(0.33,0,0.1,1)',
        easyEaseMax: 'cubic-bezier(0.8,0,0.2,1)',
        easyEase: 'cubic-bezier(0.33,0,0.67,1)',
        linear: 'cubic-bezier(0,0,1,1)',
      },
      extendedTokens: {
        dropShadow: {
          0: {
            light: 'none',
            dark: 'none',
          },
          2: {
            light: 'drop-shadow(0 0 2px rgba(0,0,0,0.12)) drop-shadow(0 1px 2px rgba(0,0,0,0.14))',
            dark: 'drop-shadow(0 0 2px rgba(0,0,0,0.24)) drop-shadow(0 1px 2px rgba(0,0,0,0.28))',
          },
          4: {
            light: 'drop-shadow(0 0 2px rgba(0,0,0,0.12)) drop-shadow(0 2px 4px rgba(0,0,0,0.14))',
            dark: 'drop-shadow(0 0 2px rgba(0,0,0,0.24)) drop-shadow(0 2px 4px rgba(0,0,0,0.28))',
          },
          8: {
            light: 'drop-shadow(0 0 2px rgba(0,0,0,0.12)) drop-shadow(0 4px 8px rgba(0,0,0,0.14))',
            dark: 'drop-shadow(0 0 2px rgba(0,0,0,0.24)) drop-shadow(0 4px 8px rgba(0,0,0,0.28))',
          },
          16: {
            light: 'drop-shadow(0 0 2px rgba(0,0,0,0.12)) drop-shadow(0 8px 16px rgba(0,0,0,0.14))',
            dark: 'drop-shadow(0 0 2px rgba(0,0,0,0.24)) drop-shadow(0 8px 16px rgba(0,0,0,0.28))',
          },
          28: {
            light: 'drop-shadow(0 0 8px rgba(0,0,0,0.12)) drop-shadow(0 14px 28px rgba(0,0,0,0.14))',
            dark: 'drop-shadow(0 0 8px rgba(0,0,0,0.24)) drop-shadow(0 14px 28px rgba(0,0,0,0.28))',
          },
          64: {
            light: 'drop-shadow(0 0 8px rgba(0,0,0,0.12)) drop-shadow(0 32px 64px rgba(0,0,0,0.14))',
            dark: 'drop-shadow(0 0 8px rgba(0,0,0,0.24)) drop-shadow(0 32px 64px rgba(0,0,0,0.28))',
          },
        },
      },
    },

    semantics: {
      // CHARM SEMANTIC TOKENS

      body: {
        bgColor: {
          light: neutralColor(100),
          dark: neutralColor(16),
        },
        fgColor: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        fontFamily: fontFamily('base'),
        fontSize: fontSize('base300'),
        fontWeight: fontWeight('regular'),
        lineHeight: lineHeight('md'),
      },
      defaultBorder: {
        size: borderWidth('thin'),
        color: {
          light: neutralColor(88),
          dark: neutralColor(32),
        },
        style: 'solid',
      },
      button: {
        // REST
        bgColor: 'var(--neutral-background1)',
        borderColor: 'var(--neutral-stroke1)',
        borderSize: borderWidth('thin'),
        borderStyle: 'solid',
        borderRadius: borderRadius('md'),
        fgColor: 'var(--neutral-foreground1)',
        fontWeight: fontWeight('regular'),
        paddingX: spacing('md'),
        paddingY: spacing('s-nudge'),
        shadow: shadow(0),

        // ACTIVE
        activeFgColor: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        activeBorderColor: {
          light: neutralColor(70),
          dark: neutralColor(42),
        },
        activeBgColor: 'var(--neutral-background1pressed)',
        activeShadow: shadow(0),

        // DISABLED
        disabledBgColor: {
          light: neutralColor(94),
          dark: neutralColor(8),
        },
        disabledBorderColor: {
          light: neutralColor(88),
          dark: neutralColor(26),
        },
        disabledFgColor: {
          light: neutralColor(74),
          dark: neutralColor(36),
        },
        disabledShadow: shadow(0),

        // FOCUS
        focusBgColor: {
          light: neutralColor(100),
          dark: neutralColor(16),
        },
        focusBorderColor: {
          light: neutralColor(82),
          dark: neutralColor(40),
        },
        focusFgColor: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        focusShadow: shadow(0),

        // HOVER
        hoverBgColor: {
          light: neutralColor(96),
          dark: neutralColor(24),
        },
        hoverBorderColor: {
          light: neutralColor(78),
          dark: neutralColor(46),
        },
        hoverFgColor: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        hoverShadow: shadow(0),
      },
      form: {
        borderColor: 'inherit',
        borderSize: 'inherit',
        borderStyle: 'inherit',
        borderRadius: 'inherit',
        bgColor: 'inherit',
        contentGap: 'inherit',
        paddingX: 'inherit',
        paddingY: 'inherit',
      },
      formControl: {
        // REST
        bgColor: 'var(--neutral-background1)',
        borderColor: 'var(--neutral-stroke1)',
        borderRadius: borderRadius('md'),
        borderSize: borderWidth('thin'),
        borderStyle: 'solid',
        fgColor: 'var(--neutral-foreground1)',
        fontSize: fontSize('base300'),
        iconGap: spacing('xxs'),
        inputHeight: '32px',
        placeholderColor: 'var(--neutral-foreground4)',
        paddingX: spacing('m-nudge'),
        paddingY: spacing('none'),

        // DISABLED
        disabledBgColor: 'transparent',
        disabledBorderColor: 'var(--neutral-stroke-disabled)',
        disabledFgColor: 'var(--neutral-foreground-disabled)',
        disabledOpacity: '1',
        disabledPlaceholderColor: 'var(--neutral-foreground-disabled)',

        // INVALID
        invalidBgColor: 'var(--neutral-background1)',
        invalidBorderColor: {
          light: color('danger', 'tint-40'),
          dark: color('danger', 'tint-30'),
        },
        invalidFgColor: 'var(--neutral-foreground1)',
        invalidPlaceholderColor: 'var(--neutral-foreground4)',
        invalidMessageFgColor: color('danger', 'primary'),

        // FOCUS
        focusBgColor: 'var(--neutral-background1)',
        focusBorderColor: 'var(--neutral-stroke1)',
        focusFgColor: 'var(--neutral-foreground1)',

        helpText: {
          fgColor: 'var(--neutral-foreground1)',
          fontSize: fontSize('base300'),
          fontWeight: fontWeight('regular'),
          gap: spacing('xxs'),
        },

        label: {
          fgColor: 'var(--neutral-foreground1)',
          fontSize: fontSize('base300'),
          fontWeight: fontWeight('regular'),
          gap: spacing('xxs'),
          requiredIndicatorGap: spacing('xxs'),
        },
      },
      heading: {
        fgColor: 'inherit',
        fontFamily: 'inherit',
        fontWeight: fontWeight('semi-bold'),
        lineHeight: lineHeight('sm'),
      },
      link: {
        // REST
        fgColor: 'var(--brand-foreground-link)',
        decoration: 'none',

        // ACTIVE
        activeFgColor: 'var(--brand-foreground-link-pressed)',
        activeDecoration: 'underline',

        // HOVER
        hoverFgColor: 'var(--brand-foreground-link-hover)',
        hoverDecoration: 'underline',

        // FOCUS
        focusFgColor: 'var(--brand-foreground-link-selected)',
        focusDecoration: 'underline',

        // VISITED
        visitedFgColor: 'var(--brand-foreground-link)',
        visitedDecoration: 'none',

        // DISABLED
        disabledFgColor: 'var(--neutral-foreground-disabled)',
        disabledDecoration: 'none',
      },
      focusOutline: {
        color: `var(--stroke-focus2)`,
        offset: spacing('xxs'),
        size: borderWidth('thick'),
        style: 'solid',
      },

      // FLUENT SEMANTIC TOKENS
      extendedTokens: {
        neutralForeground1: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        neutralForeground1Hover: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        neutralForeground1Pressed: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        neutralForeground1Selected: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        neutralForeground2: {
          light: neutralColor(26),
          dark: neutralColor(84),
        },
        neutralForeground2Hover: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        neutralForeground2Pressed: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        neutralForeground2Selected: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        neutralForeground2BrandHover: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        neutralForeground2BrandPressed: {
          light: brandColor(70),
          dark: brandColor(90),
        },
        neutralForeground2BrandSelected: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        neutralForeground3: {
          light: neutralColor(38),
          dark: neutralColor(68),
        },
        neutralForeground3Hover: {
          light: neutralColor(26),
          dark: neutralColor(84),
        },
        neutralForeground3Pressed: {
          light: neutralColor(26),
          dark: neutralColor(84),
        },
        neutralForeground3Selected: {
          light: neutralColor(26),
          dark: neutralColor(84),
        },
        neutralForeground3BrandHover: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        neutralForeground3BrandPressed: {
          light: brandColor(70),
          dark: brandColor(90),
        },
        neutralForeground3BrandSelected: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        neutralForeground4: {
          light: neutralColor(44),
          dark: neutralColor(60),
        },
        neutralForegroundDisabled: {
          light: neutralColor(74),
          dark: neutralColor(36),
        },
        neutralForegroundInvertedDisabled: 'rgba(255, 255, 255, 0.4)',
        brandForegroundLink: {
          light: brandColor(70),
          dark: brandColor(90),
        },
        brandForegroundLinkHover: {
          light: brandColor(60),
          dark: brandColor(110),
        },
        brandForegroundLinkPressed: {
          light: brandColor(40),
          dark: brandColor(90),
        },
        brandForegroundLinkSelected: {
          light: brandColor(70),
          dark: brandColor(90),
        },
        neutralForeground2Link: {
          light: neutralColor(26),
          dark: neutralColor(84),
        },
        neutralForeground2LinkHover: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        neutralForeground2LinkPressed: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        neutralForeground2LinkSelected: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        compoundBrandForeground1: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        compoundBrandForeground1Hover: {
          light: brandColor(70),
          dark: brandColor(90),
        },
        compoundBrandForeground1Pressed: {
          light: brandColor(60),
          dark: brandColor(110),
        },
        brandForeground1: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        brandForeground2: {
          light: brandColor(70),
          dark: brandColor(90),
        },
        brandForeground2Hover: {
          light: brandColor(60),
          dark: brandColor(110),
        },
        brandForeground2Pressed: {
          light: brandColor(30),
          dark: brandColor(160),
        },
        neutralForeground1Static: {
          light: neutralColor(14),
          dark: neutralColor(100),
        },
        neutralForegroundStaticInverted: {
          light: neutralColor(100),
          dark: neutralColor(100),
        },
        neutralForegroundInverted: {
          light: neutralColor(100),
          dark: neutralColor(14),
        },
        neutralForegroundInvertedHover: {
          light: neutralColor(100),
          dark: neutralColor(14),
        },
        neutralForegroundInvertedPressed: {
          light: neutralColor(100),
          dark: neutralColor(14),
        },
        neutralForegroundInvertedSelected: {
          light: neutralColor(100),
          dark: neutralColor(14),
        },
        neutralForegroundInverted2: {
          light: neutralColor(100),
          dark: neutralColor(14),
        },
        neutralForegroundOnBrand: {
          light: neutralColor(100),
          dark: neutralColor(100),
        },
        neutralForegroundInvertedLink: {
          light: neutralColor(100),
          dark: neutralColor(100),
        },
        neutralForegroundInvertedLinkHover: {
          light: neutralColor(100),
          dark: neutralColor(100),
        },
        neutralForegroundInvertedLinkPressed: {
          light: neutralColor(100),
          dark: neutralColor(100),
        },
        neutralForegroundInvertedLinkSelected: {
          light: neutralColor(100),
          dark: neutralColor(100),
        },
        brandForegroundInverted: {
          light: brandColor(100),
          dark: brandColor(80),
        },
        brandForegroundInvertedHover: {
          light: brandColor(110),
          dark: brandColor(70),
        },
        brandForegroundInvertedPressed: {
          light: brandColor(100),
          dark: brandColor(60),
        },
        brandForegroundOnLight: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        brandForegroundOnLightHover: {
          light: brandColor(70),
          dark: brandColor(90),
        },
        brandForegroundOnLightPressed: {
          light: brandColor(50),
          dark: brandColor(50),
        },
        brandForegroundOnLightSelected: {
          light: brandColor(60),
          dark: brandColor(110),
        },
        neutralBackground1: {
          light: neutralColor(100),
          dark: neutralColor(16),
        },
        neutralBackground1Hover: {
          light: neutralColor(96),
          dark: neutralColor(24),
        },
        neutralBackground1Pressed: {
          light: neutralColor(88),
          dark: neutralColor(12),
        },
        neutralBackground1Selected: {
          light: neutralColor(92),
          dark: neutralColor(22),
        },
        neutralBackground2: {
          light: neutralColor(98),
          dark: neutralColor(12),
        },
        neutralBackground2Hover: {
          light: neutralColor(94),
          dark: neutralColor(20),
        },
        neutralBackground2Pressed: {
          light: neutralColor(86),
          dark: neutralColor(8),
        },
        neutralBackground2Selected: {
          light: neutralColor(90),
          dark: neutralColor(18),
        },
        neutralBackground3: {
          light: neutralColor(96),
          dark: neutralColor(8),
        },
        neutralBackground3Hover: {
          light: neutralColor(92),
          dark: neutralColor(22),
        },
        neutralBackground3Pressed: {
          light: neutralColor(84),
          dark: neutralColor(4),
        },
        neutralBackground3Selected: {
          light: neutralColor(88),
          dark: neutralColor(12),
        },
        neutralBackground4: {
          light: neutralColor(94),
          dark: neutralColor(4),
        },
        neutralBackground4Hover: {
          light: neutralColor(98),
          dark: neutralColor(12),
        },
        neutralBackground4Pressed: {
          light: neutralColor(96),
          dark: neutralColor(8),
        },
        neutralBackground4Selected: {
          light: neutralColor(100),
          dark: neutralColor(10),
        },
        neutralBackground5: {
          light: neutralColor(92),
          dark: neutralColor(22),
        },
        neutralBackground5Hover: {
          light: neutralColor(96),
          dark: neutralColor(8),
        },
        neutralBackground5Pressed: {
          light: neutralColor(94),
          dark: neutralColor(4),
        },
        neutralBackground5Selected: {
          light: neutralColor(98),
          dark: neutralColor(12),
        },
        neutralBackground6: {
          light: neutralColor(90),
          dark: neutralColor(18),
        },
        neutralBackgroundInverted: {
          light: neutralColor(16),
          dark: neutralColor(100),
        },
        neutralBackgroundStatic: {
          light: neutralColor(20),
          dark: neutralColor(24),
        },
        neutralBackgroundAlpha: 'rgba(255, 255, 255, 0.5)',
        neutralBackgroundAlpha2: 'rgba(255, 255, 255, 0.8)',
        subtleBackground: 'transparent',
        subtleBackgroundHover: {
          light: neutralColor(96),
          dark: neutralColor(22),
        },
        subtleBackgroundPressed: {
          light: neutralColor(88),
          dark: neutralColor(12),
        },
        subtleBackgroundSelected: {
          light: neutralColor(92),
          dark: neutralColor(22),
        },
        subtleBackgroundLightAlphaHover: 'rgba(255, 255, 255, 0.7)',
        subtleBackgroundLightAlphaPressed: 'rgba(255, 255, 255, 0.5)',
        subtleBackgroundLightAlphaSelected: 'transparent',
        subtleBackgroundInverted: 'transparent',
        subtleBackgroundInvertedHover: 'rgba(0, 0, 0, 0.1)',
        subtleBackgroundInvertedPressed: 'rgba(0, 0, 0, 0.3)',
        subtleBackgroundInvertedSelected: 'rgba(0, 0, 0, 0.2)',
        transparentBackground: 'transparent',
        transparentBackgroundHover: 'transparent',
        transparentBackgroundPressed: 'transparent',
        transparentBackgroundSelected: 'transparent',
        neutralBackgroundDisabled: {
          light: neutralColor(94),
          dark: neutralColor(4),
        },
        neutralBackgroundInvertedDisabled: 'rgba(255, 255, 255, 0.1)',
        neutralStencil1: {
          light: neutralColor(90),
          dark: neutralColor(38),
        },
        neutralStencil2: {
          light: neutralColor(98),
          dark: neutralColor(24),
        },
        neutralStencil1Alpha: 'rgba(0, 0, 0, 0.1)',
        neutralStencil2Alpha: 'rgba(0, 0, 0, 0.05)',
        backgroundOverlay: 'rgba(0, 0, 0, 0.4)',
        scrollbarOverlay: 'rgba(0, 0, 0, 0.5)',
        brandBackground: {
          light: brandColor(80),
          dark: brandColor(70),
        },
        brandBackgroundHover: {
          light: brandColor(70),
          dark: brandColor(80),
        },
        brandBackgroundPressed: {
          light: brandColor(40),
          dark: brandColor(40),
        },
        brandBackgroundSelected: {
          light: brandColor(60),
          dark: brandColor(60),
        },
        compoundBrandBackground: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        compoundBrandBackgroundHover: {
          light: brandColor(70),
          dark: brandColor(110),
        },
        compoundBrandBackgroundPressed: {
          light: brandColor(60),
          dark: brandColor(90),
        },
        brandBackgroundStatic: {
          light: brandColor(80),
          dark: brandColor(80),
        },
        brandBackground2: {
          light: brandColor(160),
          dark: brandColor(20),
        },
        brandBackground2Hover: {
          light: brandColor(150),
          dark: brandColor(40),
        },
        brandBackground2Pressed: {
          light: brandColor(130),
          dark: brandColor(10),
        },
        brandBackgroundInverted: {
          light: 'white',
          dark: 'white',
        },
        brandBackgroundInvertedHover: {
          light: brandColor(160),
          dark: brandColor(160),
        },
        brandBackgroundInvertedPressed: {
          light: brandColor(140),
          dark: brandColor(140),
        },
        brandBackgroundInvertedSelected: {
          light: brandColor(150),
          dark: brandColor(150),
        },
        neutralStrokeAccessible: {
          light: neutralColor(38),
          dark: neutralColor(68),
        },
        neutralStrokeAccessibleHover: {
          light: neutralColor(34),
          dark: neutralColor(74),
        },
        neutralStrokeAccessiblePressed: {
          light: neutralColor(30),
          dark: neutralColor(70),
        },
        neutralStrokeAccessibleSelected: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        neutralStroke1: {
          light: neutralColor(82),
          dark: neutralColor(40),
        },
        neutralStroke1Hover: {
          light: neutralColor(78),
          dark: neutralColor(46),
        },
        neutralStroke1Pressed: {
          light: neutralColor(70),
          dark: neutralColor(42),
        },
        neutralStroke1Selected: {
          light: neutralColor(74),
          dark: neutralColor(36),
        },
        neutralStroke2: {
          light: neutralColor(88),
          dark: neutralColor(12),
        },
        neutralStroke3: {
          light: neutralColor(94),
          dark: neutralColor(4),
        },
        neutralStrokeSubtle: {
          light: neutralColor(88),
          dark: neutralColor(12),
        },
        neutralStrokeOnBrand: {
          light: neutralColor(100),
          dark: neutralColor(16),
        },
        neutralStrokeOnBrand2: {
          light: neutralColor(100),
          dark: neutralColor(100),
        },
        neutralStrokeOnBrand2Hover: {
          light: neutralColor(100),
          dark: neutralColor(100),
        },
        neutralStrokeOnBrand2Pressed: {
          light: neutralColor(100),
          dark: neutralColor(100),
        },
        neutralStrokeOnBrand2Selected: {
          light: neutralColor(100),
          dark: neutralColor(100),
        },
        brandStroke1: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        brandStroke2: {
          light: brandColor(140),
          dark: brandColor(50),
        },
        brandStroke2Hover: {
          light: brandColor(120),
          dark: brandColor(50),
        },
        brandStroke2Pressed: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        compoundBrandStroke: {
          light: brandColor(80),
          dark: brandColor(100),
        },
        compoundBrandStrokeHover: {
          light: brandColor(70),
          dark: brandColor(90),
        },
        compoundBrandStrokePressed: {
          light: brandColor(60),
          dark: brandColor(110),
        },
        neutralStrokeDisabled: {
          light: neutralColor(88),
          dark: neutralColor(26),
        },
        neutralStrokeInvertedDisabled: 'rgba(255, 255, 255, 0.4)',
        transparentStroke: 'transparent',
        transparentStrokeInteractive: 'transparent',
        transparentStrokeDisabled: 'transparent',
        neutralStrokeAlpha: 'rgba(0, 0, 0, 0.05)',
        strokeFocus1: {
          light: neutralColor(100),
          dark: neutralColor(0),
        },
        strokeFocus2: {
          light: neutralColor(0),
          dark: neutralColor(100),
        },
        dangerBackground1: {
          light: color('danger', 'tint-10'),
          dark: color('danger', 'tint-10'),
        },
        dangerForeground1: {
          light: color('danger', 'tint-10'),
          dark: color('danger', 'tint-10'),
        },
        dangerBackground2: {
          light: color('danger', 'tint-60'),
          dark: color('danger', 'tint-60'),
        },
        dangerForeground2: {
          light: color('danger', 'tint-50'),
          dark: color('danger', 'tint-50'),
        },
        dangerBackground3: {
          light: color('danger', 'tint-60'),
          dark: color('danger', 'shade-40'),
        },
        dangerForeground3: {
          light: color('danger', 'shade-10'),
          dark: color('danger', 'tint-40'),
        },
        dangerBorder1: {
          light: color('danger', 'tint-40'),
          dark: color('danger', 'primary'),
        },
        severeBackground1: {
          light: '#d53404',
          dark: '#d53404',
        },
        severeBackground2: {
          light: '#fdf5f1',
          dark: '#fdf5f1',
        },
        severeForeground1: {
          light: '#f2b7a1',
          dark: '#f2b7a1',
        },
        successBackground1: {
          light: color('success', 'primary'),
          dark: color('success', 'primary'),
        },
        successForeground1: {
          light: color('success', 'primary'),
          dark: color('success', 'primary'),
        },
        successBackground2: {
          light: color('success', 'tint-60'),
          dark: color('success', 'tint-60'),
        },
        successForeground2: {
          light: color('success', 'tint-50'),
          dark: color('success', 'tint-50'),
        },
        successBackground3: {
          light: color('success', 'tint-60'),
          dark: color('success', 'shade-40'),
        },
        successForeground3: {
          light: color('success', 'shade-10'),
          dark: color('success', 'tint-30'),
        },
        successBorder1: {
          light: color('success', 'tint-40'),
          dark: color('success', 'primary'),
        },
        warningBackground1: {
          light: '#fddf00',
          dark: '#fddf00',
        },
        warningForeground1: {
          light: '#766900',
          dark: '#766900',
        },
        warningBackground2: {
          light: '#fffef3',
          dark: '#fffef3',
        },
        warningForeground2: {
          light: '#fef6a9',
          dark: '#fef6a9',
        },
        warningBackground3: {
          light: '#fdf6f3',
          dark: '#411200',
        },
        warningForeground3: {
          light: '#da3b01',
          dark: '#e9835e',
        },
        warningBorder1: {
          light: '#f4bfab',
          dark: '#da3b01',
        },
      },
    },
  },
  extendedResetStyles: `
    @font-face {
      font-family: Segoe UI;
      src: url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semilight/latest.eot?');
      src:
        local('Segoe UI Semilight'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semilight/latest.eot?#iefix')
          format('embedded-opentype'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semilight/latest.woff') format('woff'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semilight/latest.ttf') format('truetype'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semilight/latest.svg#web') format('svg');
      font-weight: 300;
      font-style: normal;
    }
    @font-face {
      font-family: Segoe UI;
      src: url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/normal/latest.eot?');
      src:
        local('Segoe UI'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/normal/latest.eot?#iefix')
          format('embedded-opentype'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/normal/latest.woff') format('woff'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/normal/latest.ttf') format('truetype'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/normal/latest.svg#web') format('svg');
      font-weight: 400;
      font-style: normal;
    }
    @font-face {
      font-family: Segoe UI;
      src: url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semibold/latest.eot?');
      src:
        local('Segoe UI Semibold'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semibold/latest.eot?#iefix')
          format('embedded-opentype'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semibold/latest.woff') format('woff'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semibold/latest.ttf') format('truetype'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/semibold/latest.svg#web') format('svg');
      font-weight: 600;
      font-style: normal;
    }
    @font-face {
      font-family: Segoe UI;
      src: url('https://c.s-microsoft.com/fonts/segoe-ui/west-european/bold/latest.eot?');
      src:
        local('Segoe UI Bold'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/bold/latest.eot?#iefix')
          format('embedded-opentype'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/bold/latest.woff') format('woff'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/bold/latest.ttf') format('truetype'),
        url('https://c.s-microsoft.com/static/fonts/segoe-ui/west-european/bold/latest.svg#web') format('svg');
      font-weight: 700;
      font-style: normal;
    }
  `,
  extendedTokenHelpers: `
// TYPOGRAPHY MIXINS

export const caption2 = unsafeCSS(\`
  font-size: \${fontSize('base100')} !important;
  font-weight: \${fontWeight('regular')} !important;
\`);

export const caption2Strong = unsafeCSS(\`
  font-size: \${fontSize('base100')} !important;
  font-weight: \${fontWeight('semi-bold')} !important;
  line-height: \${lineHeight('sm')} !important;
\`);

export const caption1 = unsafeCSS(\`
  font-size: \${fontSize('base200')} !important;
  font-weight: \${fontWeight('normal')} !important;
\`);

export const caption1Strong = unsafeCSS(\`
  font-size: \${fontSize('base200')} !important;
  font-weight: \${fontWeight('semi-bold')} !important;
\`);

export const caption1Stronger = unsafeCSS(\`
  font-size: \${fontSize('base200')} !important;
  font-weight: \${fontWeight('bold')} !important;
\`);

export const body1 = unsafeCSS(\`
  font-size: \${fontSize('base300')} !important;
  font-weight: \${fontWeight('regular')} !important;
\`);

export const body1Strong = unsafeCSS(\`
  font-size: \${fontSize('base300')} !important;
  font-weight: \${fontWeight('semi-bold')} !important;
\`);

export const body1Stronger = unsafeCSS(\`
  font-size: \${fontSize('base300')} !important;
  font-weight: \${fontWeight('bold')} !important;
\`);

export const body2 = unsafeCSS(\`
  font-size: \${fontSize('base400')} !important;
  font-weight: \${fontWeight('regular')} !important;
\`);

export const subtitle2 = unsafeCSS(\`
  font-size: \${fontSize('base400')} !important;
  font-weight: \${fontWeight('semi-bold')} !important;
\`);

export const subtitle2Stronger = unsafeCSS(\`
  font-size: \${fontSize('base400')} !important;
  font-weight: \${fontWeight('bold')} !important;
\`);

export const subtitle1 = unsafeCSS(\`
  font-size: \${fontSize('base500')} !important;
  font-weight: \${fontWeight('semi-bold')} !important;
\`);

export const title3 = unsafeCSS(\`
  font-size: \${fontSize('base600')} !important;
  font-weight: \${fontWeight('semi-bold')} !important;
  line-height: \${lineHeight('sm')} !important;
\`);

export const title2 = unsafeCSS(\`
  font-size: \${fontSize('hero700')} !important;
  font-weight: \${fontWeight('semi-bold')} !important;
  line-height: \${lineHeight('sm')} !important;
\`);

export const title1 = unsafeCSS(\`
  font-size: \${fontSize('hero800')} !important;
  font-weight: \${fontWeight('semi-bold')} !important;
  line-height: \${lineHeight('sm')} !important;
\`);

export const largeTitle = unsafeCSS(\`
  font-size: \${fontSize('hero900')} !important;
  font-weight: \${fontWeight('semi-bold')} !important;
  line-height: \${lineHeight('sm')} !important;
\`);

export const display = unsafeCSS(\`
  font-size: \${fontSize('hero1000')} !important;
  font-weight: \${fontWeight('semi-bold')} !important;
  line-height: \${lineHeight('sm')} !important;
\`);
  `,
  extendedCssUtilities: `
/* TYPOGRAPHY UTILITIES */

.caption2 {
  ${caption2.cssText}
}

.caption2strong {
  ${caption2Strong.cssText}
}

.caption1 {
  ${caption1.cssText}
}

.caption1strong {
  ${caption1Strong.cssText}
}

.caption1stronger {
  ${caption1Stronger.cssText}
}

.body1 {
  ${body1.cssText}
}

.body1strong {
  ${body1Strong.cssText}
}

.body1stronger {
  ${body1Stronger.cssText}
}

.body2 {
  ${body2.cssText}
}

.subtitle2 {
  ${subtitle2.cssText}
}

.subtitle2stronger {
  ${subtitle2Stronger.cssText}
}

.subtitle1 {
  ${subtitle1.cssText}
}

.title3 {
  ${title3.cssText}
}

.title2 {
  ${title2.cssText}
}

.title1 {
  ${title1.cssText}
}

.large-title {
  ${largeTitle.cssText}
}

.display {
  ${display.cssText}
}

/* TABLE UTILITIES */

.table {
    --border-color: var(--neutral-stroke3);
    --hover-background-color: var(--subtle-background-hover);
    --hover-foreground-color: var(--neutral-foreground2hover);
    --selected-background-color: var(--subtle-background-selected);
    --selected-hover-background-color: var(--subtle-background-pressed);
    --table-background-color: var(--neutral-background1);
    --table-foreground-color: var(--neutral-foreground2);
    --table-header-color: var(--neutral-foreground1);
    --row-header-color: var(--neutral-foreground1);

    border-collapse: separate !important;
    border-spacing: 0;
    min-width: 100%;
    table-layout: fixed;
    font-family: var(--font-family-base);
  }

  .table tbody {
    background-color: var(--table-background-color);
    color: var(--table-foreground-color);
  }

  .table tr th,
  .table tr td {
    vertical-align: top;
    background-color: inherit;
    padding: var(--spacing-md);
    border: none;
    border-bottom: 1px solid var(--border-color);
  }

  .table tr th {
    font-weight: var(--font-weight-regular);
    text-align: start;
  }

  .table thead tr,
  .table tbody tr {
    background-color: var(--table-background-color) !important;
  }

  .table tbody tr {
    color: var(--table-foreground-color);
    font-size: var(--font-size-base300);
  }

  .table tbody tr:focus-within {
    outline: var(--focus-outline);
    outline-offset: calc(var(--focus-outline-offset) * -1);
  }

  .table tbody tr[aria-selected='true'] {
    background-color: var(--selected-background-color) !important;
  }

  .table thead tr th,
  .table thead tr th button {
    color: var(--table-header-color);
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-semi-bold);
  }

  .table thead tr th {
    vertical-align: top;
  }

  .table thead tr th button {
    vertical-align: middle;
  }

  .table thead tr th button:focus-visible {
    outline: var(--focus-outline);
    outline-offset: var(--focus-outline-offset);
  }

  .table tbody tr th {
    color: var(--row-header-color);
  }

  /* Hover Rows */
  .table.table--hover tbody tr:hover,
  .table.table--hover tbody tr:hover td /* needed for Safari */ {
    color: var(--hover-foreground-color);
    background-color: var(--hover-background-color) !important;
  }

  .table.table--hover tbody tr[aria-selected='true']:hover,
  .table.table--hover tbody tr[aria-selected='true']:hover td /* needed for Safari */ {
    background-color: var(--selected-hover-background-color) !important;
  }

  /* Fixed Heading */
  .table.table--fixed-heading thead th {
    position: sticky;
    top: 0;
    z-index: 1;
  }

  .table.table--fixed-heading thead tr > :first-child {
    top: 0;
    z-index: 3;
  }

  /* Fixed Column */
  .table.table--fixed-column tr > :first-child {
    position: sticky;
    left: 0;
    z-index: 2;
  }

  html[dir='rtl'] .table.table--fixed-column:not([dir='ltr']) tr > :first-child,
  :host([dir='rtl']) .table.table--fixed-column:not([dir='ltr']) tr > :first-child,
  .table.table--fixed-column[dir='rtl'] tr > :first-child {
    left: unset;
    right: 0;
  }

  /*
    Fix border not showing up when using position: sticky
    https://stackoverflow.com/questions/41882616/why-border-is-not-visible-with-position-sticky-when-background-color-exists
  */
  .table.table--fixed-heading tr,
  .table.table--fixed-column tr {
    background-clip: padding-box;
  }

  /* Responsive Table */
  .responsive-table {
    width: 100%;
    overflow-x: auto;
  }
`,
};
