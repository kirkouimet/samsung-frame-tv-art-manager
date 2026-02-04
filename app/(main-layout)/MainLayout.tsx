// Dependencies - React and Next.js
import React from 'react';

// Dependencies - Main Components

// Dependencies - Animation
import { LineLoadingAnimation } from '@structure/source/components/animations/LineLoadingAnimation';

// Component - MainLayout
export interface MainLayoutProperties {
    children: React.ReactNode;
}
export function MainLayout(properties: MainLayoutProperties) {
    // Render the component
    return (
        <>
            {/* Navigation */}
            <div className="sticky top-0 z-40 border-b border--0 backdrop-blur-3xl transition-colors">
                Nav
            </div>

            {/* Content */}
            {/* Show the line loading animation when the page is loading */}
            <React.Suspense
                fallback={
                    <div className="absolute inset-0 w-full">
                        <LineLoadingAnimation />
                    </div>
                }
            >
                <div className="relative w-full overflow-x-clip">{properties.children}</div>
            </React.Suspense>

            {/* Footer */}
            <div className="">Footer</div>
        </>
    );
}

