import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const directory = fileURLToPath(new URL('../pagebigbang/', import.meta.url)).replaceAll('\\','/').replace(/\/$/,'');
const locator = directory + '/SKILL.md';
export const name = 'pagebigbang-skill';
export const inject = ['skills'];
const candidate = {name:'pagebigbang', description:'Edit HTML reports, annotate specific sections and export clean HTML. Use clean output for final handoff.', invocation:{modelInvocable:true,userInvocable:true},provider:name,source:'bundled',rank:600,resourceBase:{kind:'directory',path:directory},locator};
export function apply(ctx) {
  ctx.skills.registerProvider(() => ({
    name,
    async list() {return {candidates:[candidate],complete:true}},
    async get(item) {
      if(item.name!==candidate.name) return;
      const {rank,locator:path,...summary}=candidate;
      const text=await readFile(path,'utf8');
      return {...summary,content:text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/,'')};
    }
  }));
}
