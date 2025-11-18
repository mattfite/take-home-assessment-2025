import { defineConfig } from "@pandacss/dev";
import {
    pageLayout,
    tableLayout,
    filtersBar,
    pagination,
    multiSelectWrapper,
    paginationButton,
    tableScroll,
    mobileCard,
    mobileCardList,
    mobileOnly,
    desktopOnly,
    paginationContainer,
    pageTitle,
} from "./src/styles/recipes";

export default defineConfig({
    // Whether to use css reset
    preflight: true,

    // Where to look for your css declarations
    //   include: ["./src/**/*.{js,jsx,ts,tsx}", "./pages/**/*.{js,jsx,ts,tsx}"],
    include: ['./src/components/**/*.{ts,tsx,js,jsx}', './src/app/**/*.{ts,tsx,js,jsx}'],


    // Files to exclude
    exclude: [],

    // Useful for theme customization
    theme: {
        extend: {
            recipes: {
                pageLayout,
                tableLayout,
                filtersBar,
                pagination,
                multiSelectWrapper,
                paginationButton,
                tableScroll,
                mobileCard,
                mobileCardList,
                mobileOnly,
                desktopOnly,
                paginationContainer,
                pageTitle,
            },
            semanticTokens: {
                colors: {
                    // Most important: use semantic tokens
                    bg: {
                        DEFAULT: { value: "{colors.gray.50}" },
                        _dark: { value: "{colors.gray.900}" },
                    },
                    text: {
                        DEFAULT: { value: "{colors.gray.900}" },
                        _dark: { value: "{colors.gray.100}" },
                    },
                    cardBg: {
                        DEFAULT: { value: "white" },
                        _dark: { value: "{colors.gray.800}" },
                    },
                    subtle: {
                        DEFAULT: { value: "{colors.gray.100}" },
                        _dark: { value: "{colors.gray.800}" },
                    },
                    muted: {
                        DEFAULT: { value: "{colors.gray.200}" },
                        _dark: { value: "{colors.gray.700}" },
                    },
                    canvas: {
                        DEFAULT: { value: "white" },
                        _dark: { value: "{colors.gray.900}" },
                    },
                    border: {
                        DEFAULT: { value: "{colors.gray.300}" },
                        _dark: { value: "{colors.gray.700}" },
                    },
                    disabled: {
                        DEFAULT: { value: "{colors.gray.300}" },
                        _dark: { value: "{colors.gray.600}" },
                    },
                    fg: {
                        DEFAULT: { value: "{colors.gray.900}" },
                        _dark: { value: "{colors.gray.100}" },
                    },
                    table: {
                        stripe: {
                            DEFAULT: { value: "{colors.gray.200}" },
                            _dark: { value: "{colors.gray.700}" },
                        },
                    },
                    tableHeader: {
                        DEFAULT: { value: "{colors.brand.100}" },
                        _dark: { value: "{colors.brand.800}" },
                    },
                },
            },
            tokens: {
                colors: {
                    brand: {
                        50: { value: "#f5f9ff" },
                        100: { value: "#dbe8ff" },
                        200: { value: "#b7d1ff" },
                        300: { value: "#8ab5ff" },
                        400: { value: "#5792ff" },
                        500: { value: "#2a6dff" },
                        600: { value: "#1a52db" },
                        700: { value: "#1540a9" },
                        800: { value: "#11327f" },
                        900: { value: "#0c2354" },
                    },
                },
                spacing: {
                    px: { value: "1px" },
                    0: { value: "0" },
                    1: { value: "4px" },
                    2: { value: "8px" },
                    3: { value: "12px" },
                    4: { value: "16px" },
                    5: { value: "20px" },
                    6: { value: "24px" },
                    8: { value: "32px" },
                    10: { value: "40px" },
                },
                radii: {
                    sm: { value: "4px" },
                    md: { value: "8px" },
                    lg: { value: "12px" },
                },
            },
            breakpoints: {
                sm: "480px",
                md: "768px",
                lg: "1024px",
                xl: "1280px",
            },
        },
    },

    // The output directory for your css system
    outdir: "styled-system",
});
