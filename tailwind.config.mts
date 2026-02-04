// Dependencies - Structure (Have to use relative paths here)
import { TailwindConfiguration as StructureTailwindConfiguration } from './libraries/structure/source/theme/TailwindConfiguration';

// Dependencies - Theme
import type { Config as TailwindConfigurationInterface } from 'tailwindcss';

// Tailwind CSS configuration object - extends the structure configuration
export const TailwindConfiguration = {
    ...StructureTailwindConfiguration,
    theme: {
        ...StructureTailwindConfiguration.theme,
        container: {
            center: true,
            padding: {
                DEFAULT: '1.5rem',
            },
            screens: {
                lg: '1024px',
                xl: '1024px',
                '2xl': '1024px',
            },
        },
        extend: {
            ...(StructureTailwindConfiguration.theme?.extend || {}),
            // Utility classes are defined in /app/_theme/styles/utilities.css using @utility
            // Use .css files to define utilities, not this Tailwind configuration file
        },
    },
    plugins: [...(StructureTailwindConfiguration.plugins || [])],
} satisfies TailwindConfigurationInterface;

// Export - Default
export default TailwindConfiguration;
