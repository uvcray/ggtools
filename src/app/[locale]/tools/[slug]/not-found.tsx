import { Link } from "@/i18n/navigation";
export default function NotFound() {
 return <section className="tool-page section-wrap"><h1>Tool not found</h1><p>This tool does not exist yet.</p><Link href="/tools/text">Browse text tools</Link></section>;
}