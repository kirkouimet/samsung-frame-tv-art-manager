// Dependencies - Frameworks
import { Metadata } from 'next';

// Dependencies - Components
// Page - Home
import { RootPage } from '@project/app/RootPage';

// Next.js Metadata
export async function generateMetadata(): Promise<Metadata> {
    return {
        title: 'Samsung Frame TV Art Manager',
    };
}
export default RootPage;
