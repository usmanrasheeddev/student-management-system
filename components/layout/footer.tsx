import { ShieldCheck, Database } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-2 text-[10px] text-slate-500">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-medium">
          <span className="font-bold text-slate-800">GIFT University SAMS v1.0</span>
          <span>•</span>
          <span>Gujranwala</span>
        </div>

        <div className="flex items-center gap-3 text-[10px] text-slate-500 font-mono">
          <span>Prisma SQLite</span>
          <span>•</span>
          <span>JWT RBAC</span>
        </div>
      </div>
    </footer>
  );
}
