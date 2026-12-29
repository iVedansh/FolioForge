export function deploymentIssues(env) {
 const issues=[];
 if(!env.FF_TRUSTED_IP_HEADER?.trim() || !/^[a-zA-Z0-9-]+$/.test(env.FF_TRUSTED_IP_HEADER)) issues.push('FF_TRUSTED_IP_HEADER must name a single-IP header overwritten by your trusted reverse proxy.');
 return issues;
}
