import {configuredOrigins} from '../server/native-registry.mjs';
import '../public/style.css';
import type { ReactNode } from 'react';
export default function Layout({children}:{children:ReactNode}) {return <html lang="en"><head>{Object.values(configuredOrigins()).map(origin=><link key={origin} rel="preconnect" href={origin}/>)}</head><body>{children}</body></html>}
