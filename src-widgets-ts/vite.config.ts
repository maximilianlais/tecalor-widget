import react from '@vitejs/plugin-react';
import commonjs from 'vite-plugin-commonjs';
import { federation } from '@module-federation/vite';
import { moduleFederationShared } from '@iobroker/types-vis-2/modulefederation.vis.config';
import { readFileSync } from 'node:fs';

const pack = JSON.parse(readFileSync('./package.json').toString());

export default {
    plugins: [
        federation({
            manifest: true,
            name: 'tecalorWidget',
            filename: 'customWidgets.js',
            exposes: {
                './TecalorHeatPumpWidget': './src/TecalorHeatPumpWidget',
                './translations': './src/translations',
            },
            remotes: {},
            shared: moduleFederationShared(pack),
            dts: false,
        }),
        react(),
        commonjs(),
    ],
    server: {
        port: 4173,
        strictPort: true,
    },
    base: './',
    resolve: {
        dedupe: ['react', 'react-dom'],
    },
    build: {
        target: 'chrome89',
        outDir: './build',
    },
};
