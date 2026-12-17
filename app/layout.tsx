import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Kros Operations',description:'Tu operación de limpieza, en orden.',manifest:'/manifest.webmanifest',icons:{icon:'/favicon.svg'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="es"><body>{children}</body></html>}
