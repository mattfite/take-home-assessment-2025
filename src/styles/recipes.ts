// src/styles/recipes.ts
import { defineRecipe } from "@pandacss/dev";

export const pageLayout = defineRecipe({
    className: "pageLayout",
    description: "Page wrapper + responsive spacing",
    base: {
        maxWidth: { base: "100%", md: "960px" },
        margin: "0 auto",
        padding: { base: "4", md: "8" },
        display: "flex",
        flexDirection: "column",
        gap: { base: "4", md: "6" },
    },
});

export const filtersBar = defineRecipe({
    className: "filtersBar",
    base: {
        display: "flex",
        flexDirection: { base: "column", md: "row" },
        gap: { base: "4", md: "3" },
        alignItems: { base: "stretch", md: "center" },
        justifyContent: "space-between",
        padding: { base: "4", md: "6" },
        bg: "bg.subtle",
        borderRadius: "lg",
    },
});

export const tableLayout = defineRecipe({
    className: "tableLayout",
    base: {
        width: "100%",
        borderCollapse: "collapse",
        fontSize: "14px",
        "& th": {
            padding: { base: "6px", md: "8px" },
            textAlign: "left",
            bg: "tableHeader",
            fontWeight: "600",
            cursor: "pointer",
            whiteSpace: { base: "nowrap", md: "normal" },
            fontSize: { base: "12px", md: "14px" },
        },
        "& td": {
            padding: { base: "6px", md: "10px" },
            borderTop: "1px solid token(colors.border.default)",
            fontSize: { base: "13px", md: "14px" },
        },
        "& tr:nth-child(even) td": {
            bg: { base: "transparent", md: "table.stripe" },
        },
    },
});

export const pagination = defineRecipe({
    className: "pagination",
    base: {
        display: "flex",
        flexWrap: "wrap",              // <-- ★ critical for mobile
        justifyContent: "center",
        alignItems: "center",
        gap: { base: "2", md: "3" },
        paddingY: "4",
        maxWidth: "100%",              // <-- ★ prevents overflow
        minWidth: "0",
        textAlign: "center",           // <-- helps wrap visually
        marginInline: "auto",
        "& > *": {
            minWidth: "0",               // ★ prevents children from expanding parent
            flexShrink: 1,               // ★ allow shrinking
        },
    },
});

export const multiSelectWrapper = defineRecipe({
    className: "multiSelectWrapper",
    base: {
        width: "100%",
        maxWidth: { base: "100%", md: "340px" },
    },
});

export const paginationButton = defineRecipe({
    className: "paginationButton",
    base: {
        paddingX: "3",
        paddingY: "1",
        borderRadius: "md",
        bg: "brand.500",
        color: "white",
        fontSize: "14px",
        cursor: "pointer",
        _hover: {
            bg: "brand.600",
        },
        _disabled: {
            bg: "bg.disabled",
            color: "fg.disabled",
            cursor: "not-allowed",
        },
    },
});

export const tableScroll = defineRecipe({
    className: "tableScroll",
    base: {
        width: "100%",
        overflowX: "auto",
        WebkitOverflowScrolling: "touch",
        borderRadius: "md",
    },
});

export const mobileCard = defineRecipe({
    className: "mobileCard",
    base: {
        display: { base: "flex", md: "none" },
        flexDirection: "column",
        padding: "4",
        borderRadius: "md",
        bg: "bg.canvas",
        boxShadow: "shadow.sm",
        gap: "2",
        marginBottom: "4",
    },
});

export const mobileCardList = defineRecipe({
    className: "mobileCardList",
    base: {
        display: { base: "flex", md: "none" },
        flexDirection: "column",
        gap: "4",
    },
});

// recipes.ts
export const mobileOnly = defineRecipe({
    className: "mobileOnly",
    base: {
        display: { base: "block", md: "none" },
    },
});

export const desktopOnly = defineRecipe({
    className: "desktopOnly",
    base: {
        display: { base: "none", md: "block" },
    },
});

export const paginationContainer = defineRecipe({
    className: "paginationContainer",
    base: {
        width: "100%",
        display: "flex",
        justifyContent: "center",
        paddingY: "4",
        overflowX: "hidden",
        flexWrap: "wrap",
    },
});

export const pageTitle = defineRecipe({
  className: "pageTitle",
  base: {
    fontSize: { base: "2xl", md: "3xl" },
    fontWeight: "bold",
    color: "text",
    marginBottom: { base: "4", md: "6" },
    textAlign: "center",
  },
});