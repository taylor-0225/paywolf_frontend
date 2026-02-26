import type { Config } from 'tailwindcss'
import plugin from "tailwindcss/plugin";

const config: Config = {
    darkMode: ['class', '[data-theme="dark"]'],
    daisyui: {
        darkTheme: false,
    },
    content: [
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic':
                    'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
            colors: {
                primary: {
                    light: '#F7F9FB',
                    purple: {
                        50: "rgba(229, 236, 246, 0.50)"
                    }
                },
                black: {
                    100: '#000000',
                    70: '#363636',
                    40: '#1C1C1C66',
                    5: 'rgba(28, 28, 28, 0.05)',
                },
                dark: {
                    100: '#1A1B1E',
                    70: '#2E3033',
                },
                grey: {
                    100: '#B8B8B8',
                    90: '#F6F6F6',
                },
                greyblack: '#747474',
                bluedeep: '#99B2C6',
                success: '#3FB8A9',
                red: '#FA5757',
            },
            fontFamily: {
                quicksand: ['Quicksand', 'sans-serif'],
                inter: ['Inter', 'sans-serif'],
            },
            fontSize: {
                0: ['0px', '0px'],
                sm: ['12px', '16px'],
                lt: ['13px', '16px'],
                md: ['14px', '22px'],
                lg: ['15px', '23px'],
                xl: ['18px', '26px'],
                '2xl': ['26px', '34px'],
                '3xl': ['30px', '38px'],
                '4xl': ['32px', '40px'],
                '5xl': ['40px', '40px'],
                '48c': ['48px', '68px'],
                '6xl': ['68px', '84px'],
                '7xl': ['78px', '96px'],
            },
        },
    },
    plugins: [
        plugin(function ({addComponents, addUtilities}) {
            addComponents({
                '.h1': {
                    '@apply font-quicksand text-6xl font-bold': {}
                },
                '.h2': {
                    '@apply font-quicksand text-5xl font-bold': {}
                },
                '.h3': {
                    '@apply font-quicksand text-4xl font-bold': {}
                },
                '.title1': {
                    '@apply font-quicksand text-3xl font-bold': {}
                },
                '.title2': {
                    '@apply font-quicksand text-2xl font-bold': {}
                },
                '.title3': {
                    '@apply font-quicksand text-xl font-bold': {}
                },
                '.title4': {
                    '@apply font-quicksand text-xl font-normal': {}
                },
                '.headline': {
                    '@apply font-quicksand text-lg font-bold': {}
                },
                '.body': {
                    '@apply font-quicksand text-lg font-normal': {}
                },
                '.caption1': {
                    '@apply font-quicksand text-md font-bold': {}
                },
                '.caption2': {
                    '@apply font-quicksand text-lt font-normal': {}
                },
                '.caption3': {
                    '@apply font-quicksand text-sm font-bold': {}
                },
                '.caption4': {
                    '@apply font-quicksand text-sm font-normal': {}
                },
                '.custom48': {
                    '@apply text-48c font-semibold': {}
                }
            });
        }),
    ]
}
export default config
