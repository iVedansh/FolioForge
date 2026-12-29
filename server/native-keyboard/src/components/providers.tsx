import Preloader from "./preloader";
import { ThemeProvider } from "./theme-provider";
import MotionPreferences from "./motion-preferences";
export const Providers = ({children}:{children:React.ReactNode}) => <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange><MotionPreferences><Preloader disabled>{children}</Preloader></MotionPreferences></ThemeProvider>;
