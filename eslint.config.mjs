// Dependencies - Third-party
// Dependencies
import EsLint from '@eslint/js';
// TypeScript
import EsLintConfigurationPrettier from 'eslint-config-prettier';
// JavaScript
import TypeScriptEsLint from 'typescript-eslint';

// Dependencies - Local Components
import {
    structureIgnorePatterns,
    structureJavaScriptConfiguration,
    structureTypeScriptConfiguration,
    structureJavaScriptAndTypeScriptGlobals,
    structureJavaScriptAndTypeScriptPlugins,
    structureJavaScriptAndTypeScriptSettings,
    structureJavaScriptAndTypeScriptRules,
    structureNextJsExceptionConfiguration,
} from './libraries/structure/code-quality/eslint/StructureEsLintConfiguration.mjs';

// JavaScript and TypeScript plugins
const javaScriptAndTypeScriptPlugins = {
    ...structureJavaScriptAndTypeScriptPlugins,
};

// JavaScript and TypeScript settings
const javaScriptAndTypeScriptSettings = {
    ...structureJavaScriptAndTypeScriptSettings,
};

// JavaScript and TypeScript rules
const javaScriptAndTypeScriptRules = {
    ...structureJavaScriptAndTypeScriptRules,
};

// Export - Default
export default [
    {
        // Global ignore patterns
        ignores: [...structureIgnorePatterns, 'tasks/**'],
    },

    // Baseline recommendations
    EsLint.configs.recommended, // Plain JavaScript best practices
    ...TypeScriptEsLint.configs.recommended, // TypeScript-aware variants

    // JavaScript & JSX
    {
        files: structureJavaScriptConfiguration.files,
        languageOptions: {
            parserOptions: structureJavaScriptConfiguration.languageOptions.parserOptions,
            globals: {
                ...structureJavaScriptConfiguration.globals,
                ...structureJavaScriptAndTypeScriptGlobals,
            },
        },
        linterOptions: structureJavaScriptConfiguration.linterOptions,
        settings: {
            ...javaScriptAndTypeScriptSettings,
        },
        plugins: javaScriptAndTypeScriptPlugins,
        rules: {
            ...javaScriptAndTypeScriptRules,
            ...structureJavaScriptConfiguration.rules,
        },
    },

    // TypeScript & TSX
    {
        files: structureTypeScriptConfiguration.files,
        languageOptions: {
            parser: TypeScriptEsLint.parser,
            parserOptions: structureTypeScriptConfiguration.languageOptions.parserOptions,
            globals: structureJavaScriptAndTypeScriptGlobals,
        },
        settings: {
            ...javaScriptAndTypeScriptSettings,
        },
        plugins: javaScriptAndTypeScriptPlugins,
        rules: {
            ...javaScriptAndTypeScriptRules,
            ...structureTypeScriptConfiguration.rules,
        },
    },

    // Exception for Next.js auto-generated file
    structureNextJsExceptionConfiguration,

    // Disable stylistic rules Prettier owns (must come last)
    EsLintConfigurationPrettier,
];
