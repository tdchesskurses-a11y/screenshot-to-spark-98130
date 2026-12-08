import { createFileRoute, notFound } from '@tanstack/react-router';
import { forwarders } from '@/data/forwarders';
import { TrustDossier } from '@/components/trust-dossier';
import { silkHead } from '@/lib/silk-meta';
export const Route=createFileRoute('/speditionen/$id')({loader:({params})=>{const f=forwarders.find(x=>x.id===params.id);if(!f)throw notFound();return f},head:({loaderData})=>silkHead(loaderData?`${loaderData.name} – Trust-Dossier`:'Speditionsprofil nicht verfügbar','Transportkennzahlen, Verifizierungsstufen, Versicherungsdeckung und Transportreferenzen im SilkTrust-Dossier.'),component:Dossier});
function Dossier(){const f=Route.useLoaderData();return <TrustDossier forwarder={f}/>}
