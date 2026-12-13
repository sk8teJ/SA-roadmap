import {spawnSync} from 'node:child_process';

const result=spawnSync(process.platform==='win32'?'npx.cmd':'npx',['wrangler','deploy'],{stdio:'inherit',shell:process.platform==='win32'});
if(result.error)throw result.error;
process.exit(result.status??1);
