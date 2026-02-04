// Dependencies - Next.js
import { Metadata } from 'next';

// Next.js Metadata
export async function generateMetadata(): Promise<Metadata> {
    return {
        title: 'Samsung Frame TV Art Manager',
    };
}

// Page - Home
import { RootPage } from '@project/app/RootPage';
export default RootPage;
