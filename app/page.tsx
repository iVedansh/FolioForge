import {mailConfigured,verificationRequired} from '../server/account';
import {configuredOrigins} from '../server/native-registry.mjs';
import {getServerSession} from 'next-auth';
import {authOptions} from '../server/auth';
import Studio from './studio';
export default async function Home(){const session=await getServerSession(authOptions);const active=(session as {owner?:string}|null)?.owner?session:null;return <Studio mailAvailable={mailConfigured()} emailVerification={verificationRequired()} nativeOrigins={configuredOrigins()} key={(active as {owner?:string}|null)?.owner||"guest"} accountKey={(active as {owner?:string}|null)?.owner} user={active?.user?.name||active?.user?.email||null}/>}
