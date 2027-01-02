import { Briefcase, Calculator, GraduationCap, Pill, ShieldCheck, Stethoscope } from 'lucide-react'
import { life } from '@/data/life'

/** Ids match data/experience.ts, which holds dates, titles and the technical account. */
export const STOPS = [
  { id: 'lemoius', year: '2020', name: 'Lemoius', place: 'India', icon: Briefcase, line: 'My first job: helping people get matched to the right work.' },
  { id: 'cognizant', year: '2021', name: 'Cognizant', place: 'India', icon: Calculator, line: 'I replaced spreadsheets so sales teams got paid correctly, every day.' },
  { id: 'sun-pharma', year: '2022', name: 'Sun Pharma', place: 'India', icon: Pill, line: 'I taught AI to read medicine documents and pull out what matters.' },
  { id: 'unt-gta', year: '2024', name: 'University of North Texas', place: 'Texas', icon: GraduationCap, line: 'I crossed the world for a master’s degree, and taught while I earned it.', photo: life.graduation },
  { id: 'ideate-technologies', year: '2026', name: 'Ideate Technologies', place: 'United States', icon: Stethoscope, line: 'I helped hospitals give doctors safer answers, faster.' },
  { id: 'jpmc', year: 'Now', name: 'JPMC', place: 'United States', icon: ShieldCheck, line: 'I build AI that clears false fraud alarms and untangles old software.' },
]
