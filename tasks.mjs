import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';

const source = 'src-widgets-ts/build';
const target = 'widgets/tecalor';

if (!existsSync(source)) {
    throw new Error(`Build output missing: ${source}`);
}

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
cpSync(source, target, { recursive: true });
console.log(`Copied vis-2 widget build to ${target}`);
