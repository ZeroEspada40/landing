import { defineConfig } from 'vite'

export default defineConfig({
    base: '/landing/',

    build: {
        rollupOptions: {
            input: {
                main: './index.html',
                about: './about.html'
            }
        }
    }
})