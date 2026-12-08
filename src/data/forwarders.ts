export type AccountType = 'supplier' | 'receiver' | 'forwarder';
export type TransportMode = 'Multimodal' | 'Schiene' | 'LKW';
export interface SearchCriteria { origin: string; destination: string; mode: TransportMode; goods: string; priority: string; }
export const initialCriteria: SearchCriteria = { origin: 'China', destination: 'Deutschland', mode: 'Multimodal', goods: 'Standard', priority: 'Höchste Versicherungsdeckung' };
export interface Forwarder { id: string; name: string; short: string; country: string; city: string; flag: string; score: number; level: number; days: string; insurance: number; languages: string[]; modes: TransportMode[]; rating: string; reviews: number; onTime: string; customs: string; response: string; countries: string[]; color: string; }
export const forwarders: Forwarder[] = [
 {id:'steppe-trans',name:'Steppe Trans Logistics',short:'ST',country:'Kasachstan',city:'Almaty',flag:'🇰🇿',score:96,level:3,days:'18–22',insurance:5,languages:['DE','EN','RU','ZH'],modes:['Multimodal','Schiene'],rating:'4,9',reviews:128,onTime:'98,2',customs:'4,2',response:'1,5',countries:['China','Deutschland','Kasachstan','Aserbaidschan','Georgien'],color:'teal'},
 {id:'caucasus-bridge',name:'Caucasus Bridge Logistics',short:'CB',country:'Georgien',city:'Tiflis',flag:'🇬🇪',score:94,level:3,days:'20–24',insurance:3,languages:['DE','EN','RU'],modes:['Multimodal','LKW'],rating:'4,8',reviews:96,onTime:'97,6',customs:'5,1',response:'2',countries:['China','Deutschland','Kasachstan','Aserbaidschan','Georgien'],color:'blue'},
 {id:'silkway-cargo',name:'Silkway Cargo',short:'SC',country:'Usbekistan',city:'Taschkent',flag:'🇺🇿',score:91,level:2,days:'21–26',insurance:2,languages:['EN','RU','ZH'],modes:['Multimodal','Schiene','LKW'],rating:'4,8',reviews:84,onTime:'96,4',customs:'6',response:'2,5',countries:['China','Deutschland','Kasachstan','Usbekistan'],color:'amber'},
 {id:'rhein-asia',name:'Rhein–Asia Transport',short:'RA',country:'Deutschland',city:'Duisburg',flag:'🇩🇪',score:98,level:3,days:'16–20',insurance:10,languages:['DE','EN','ZH'],modes:['Multimodal','Schiene','LKW'],rating:'4,9',reviews:212,onTime:'99,1',customs:'3,8',response:'1',countries:['China','Deutschland','Kasachstan','Usbekistan','Aserbaidschan','Georgien'],color:'blue'},
];
export interface DirectoryFilters { country: string; level: number; insurance: number; language: string; rating: number; }
export const emptyFilters: DirectoryFilters = {country:'Alle Länder',level:0,insurance:0,language:'Alle Sprachen',rating:0};
export function matchForwarders(criteria: SearchCriteria, filters: DirectoryFilters = emptyFilters) {
 return forwarders.filter(f => f.countries.includes(criteria.origin) && f.countries.includes(criteria.destination) && f.modes.includes(criteria.mode) && (filters.country === 'Alle Länder' || filters.country === f.country) && f.level >= filters.level && f.insurance >= filters.insurance && (filters.language === 'Alle Sprachen' || f.languages.includes(filters.language)) && Number(f.rating.replace(',','.')) >= filters.rating);
}
export function incoterms(account: AccountType) { return account === 'receiver' ? ['DDP', 'DAP'] : ['EXW', 'FOB']; }
export interface CompanyDraft { name: string; country: string; year: string; languages: string[]; corridors: string[]; modes: string[]; insurance: boolean; licenses: boolean; tir: boolean; }
export const initialCompany: CompanyDraft = {name:'',country:'Kasachstan',year:'2014',languages:['EN','RU'],corridors:['Khorgos','Aktau'],modes:['Multimodal'],insurance:false,licenses:false,tir:false};
export function provisionalScore(company: CompanyDraft) { return Math.min(65, (company.name.trim() ? 15 : 0) + (company.country ? 10 : 0) + (company.corridors.length ? 10 : 0) + (company.modes.length ? 5 : 0) + (company.insurance ? 10 : 0) + (company.licenses ? 10 : 0) + (company.tir ? 5 : 0)); }
export function canRequestAccount(flow: 'search' | 'company', step: number) { return flow === 'search' ? step >= 3 : step >= 3; }
