import './globals.css';
import {Providers} from '@/components/providers';
export const metadata={title:'Portfolio',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className="font-sans" suppressHydrationWarning><body><Providers>{children}</Providers></body></html>}
