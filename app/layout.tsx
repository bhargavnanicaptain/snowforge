import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Thirumala Bhargav Vallamkonda | ServiceNow Developer",
 description: "ServiceNow Developer portfolio — ITSM, JavaScript, GlideRecord, Business Rules, Script Includes and workflow automation."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}
