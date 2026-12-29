import {deploymentIssues} from './server/deployment-config.mjs';
export async function register(){
 if(process.env.NEXT_RUNTIME!=='nodejs')return;
 for(const issue of deploymentIssues(process.env)) console.warn('[FolioForge] '+issue+' Authentication requests without a valid trusted IP are rejected in public production.');
}
