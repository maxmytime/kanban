import { defineConfig } from 'vite';

export default defineConfig({
    resolve: {
        alias: {
            '~bootstrap': 'bootstrap', // Alias for easy Bootstrap imports
        },
    },
    // Other Vite configurations as needed
});