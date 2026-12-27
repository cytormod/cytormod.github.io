import {cpSync,existsSync,mkdirSync,rmSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const source=fileURLToPath(new URL('../',import.meta.url));
const root=path.dirname(path.resolve(source));
const output=path.join(source,'out');
if(!existsSync(path.join(output,'index.html')))throw new Error('Run npm run build first.');
// Replace only generated directories; retain unrelated repo contents.
for(const name of ['_next','_not-found','404'])rmSync(path.join(root,name),{recursive:true,force:true});
cpSync(output,root,{recursive:true});
writeFileSync(path.join(root,'.nojekyll'),'');
for(const [folder,hash] of Object.entries({projects:'work',education:'journey',blog:'journal',contact:'contact'})){
 const dir=path.join(root,folder);mkdirSync(dir,{recursive:true});
 writeFileSync(path.join(dir,'index.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>The Arcane Atlas</title><link rel="canonical" href="https://cytormod.github.io/#${hash}"><meta http-equiv="refresh" content="0;url=/#${hash}"></head><body><p>The portfolio is now a single page. <a href="/#${hash}">Continue to the updated section</a>.</p></body></html>`);
}
console.log('Exported the Next.js static site to the GitHub Pages repository root.');
