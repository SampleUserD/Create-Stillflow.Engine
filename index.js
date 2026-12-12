#!/usr/bin/env node

import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { resolve, join, basename } from 'node:path';
import { spawnSync } from 'node:child_process';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout, exit } from 'node:process';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const TEMPLATE_DIR = join(__dirname, `template`);

const cyan = s => `\x1b[36m${s}\x1b[0m`;
const green = s => `\x1b[32m${s}\x1b[0m`;
const red = s => `\x1b[31m${s}\x1b[0m`;

let project_name = process.argv[2];

if (!project_name) {
  const rl = createInterface({ input: stdin, output: stdout });

  project_name = (await rl.question(`Project name: `)).trim();

  rl.close();
}

if (!project_name) {
  console.error(red(`[\u{274C}] Project name is required`));
  exit(1);
}

const target_dir = resolve(process.cwd(), project_name);

if (existsSync(target_dir) && readdirSync(target_dir).length > 0) {
  console.error(red(`[\u{274C}] Directory "${project_name}" does exist already`));
  exit(1);
}

if (!/^[a-z0-9._-]+$/.test(project_name)) {
  console.error(red(`[\u{274C}] Name "${project_name}" is bad for npm-package. Please, use characters [a-z], [0-9], "-", "_", "."`));
  exit(1);
}

console.log(cyan(`> Creating project in ${target_dir}`));

await mkdir(target_dir, { recursive: true });

if (!existsSync(TEMPLATE_DIR)) {
  console.error(`\n${red(`Template not found. Package seems to be broken`)}`)
  exit(1)
}

await cp(TEMPLATE_DIR, target_dir, { recursive: true });

const pkg_path = join(target_dir, 'package.json');
const pkg = JSON.parse(await readFile(pkg_path, 'utf-8'));

project_name = project_name === '.' ? basename(project_name) : project_name

pkg.name = project_name;

await writeFile(pkg_path, JSON.stringify(pkg, null, 2) + '\n', 'utf-8');

console.log(cyan(`> Installing dependencies (please, be patient...)`));

const ua = process.env.npm_config_user_agent ?? String();
const pm = ua.startsWith('pnpm') ? 'pnpm' : ua.startsWith('yarn') ? 'yarn' : ua.startsWith('bun') ? 'bun' : 'npm';
const win = process.platform === 'win32';
const result = spawnSync(pm, ['install'], { cwd: target_dir, stdio: 'inherit', shell: win });
const installation = spawnSync(pm, [pm === 'npm' ? 'install' : 'add', '@stillflow/engine'], { cwd: target_dir, stdio: 'inherit', shell: win });

if (result.status !== 0) {
  console.log(`\n${red(`[\u{274C}] Install failed!`)}`);
  exit(result.status ?? 1);
}

console.log(`\n${green(`[\u{2713}] Project ${project_name} is ready!`)}`)
console.log(` Next steps:`)
console.log(cyan(`    cd ${project_name}`))
console.log(cyan(`    npm run dev`))
console.log(`\n Open browser and you will see Stillflow in action`)