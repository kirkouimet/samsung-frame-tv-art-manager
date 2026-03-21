// Dependencies - Theme
import { Theme } from './libraries/structure/source/theme/ThemeTypes';

// Dependencies - Local Components
import { StructureSettingsInterface } from './libraries/structure/StructureSettings';

// ProjectSettings
export const ProjectSettings: StructureSettingsInterface = {
    version: '1.0.0',
    identifier: 'samsungFrameTvArtManager',
    title: 'Samsung Frame TV Art Manager',
    ownerDisplayName: 'Kirk Ouimet',
    tagline: 'Art Manager for Samsung Frame TVs',
    description: 'A web app that allows you to manage the art on your Samsung Frame TV.',
    url: 'https://localhost:7267/',
    environments: {
        production: {
            hosts: ['localhost'],
        },
    },
    apis: {
        base: {
            host: 'localhost:7267',
            graphQlPath: '/graphql',
            webSocketPath: '/web-socket/user/connect',
        },
    },
    modules: {
        accounts: false,
        engagement: false,
        support: false,
        posts: false,
        commerce: false,
    },
    theme: {
        defaultTheme: Theme.Dark,
    },
    assets: {
        host: 'localhost:7267',
        favicon: {
            light: {
                location: '/images/icons/favicon/favicon-light.png',
            },
            dark: {
                location: '/images/icons/favicon/favicon-dark.png',
            },
        },
        logo: {
            light: {
                location: '/images/logo/logo.svg',
            },
            dark: {
                location: '/images/logo/logo-inverted.svg',
            },
            width: 180,
            height: 37,
        },
    },
    sourceCodeRepositories: {
        structure: {
            url: 'https://github.com/system-inc/structure-next/',
        },
        project: {
            url: 'https://github.com/kirkouimet/samsung-frame-tv-art-manager/',
        },
    },
    platforms: {
        x: {
            title: 'X',
            url: 'https://x.com/kirkouimet',
            type: 'social',
        },
    },
};

// Export - Default
export default ProjectSettings;
