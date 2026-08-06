'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download, FileText, Printer } from 'lucide-react';

interface ExportButtonProps {
  title: string;
  data: any[];
  filename?: string;
}

export function ExportButton({ title, data, filename = 'sams-attendance-report' }: ExportButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const exportCSV = () => {
    if (!data || data.length === 0) return;
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map((obj) =>
      Object.values(obj)
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',')
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsOpen(false);
  };

  const exportPDFPrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const headers = data.length > 0 ? Object.keys(data[0]) : [];
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 30px; color: #1e293b; }
            .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #1e40af; padding-bottom: 15px; }
            .header h1 { margin: 0; color: #1e40af; font-size: 24px; }
            .header p { margin: 5px 0 0 0; color: #64748b; font-size: 12px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }
            th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: left; }
            th { background-color: #f1f5f9; color: #0f172a; font-weight: bold; }
            tr:nth-child(even) { background-color: #f8fafc; }
            .footer { margin-top: 40px; font-size: 10px; text-align: center; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 10px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Student Attendance Management System (SAMS)</h1>
            <p>${title} • Generated on ${new Date().toLocaleString()}</p>
          </div>
          <table>
            <thead>
              <tr>
                ${headers.map((h) => `<th>${h.toUpperCase()}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${data
                .map(
                  (row) =>
                    `<tr>${headers.map((h) => `<td>${row[h] ?? ''}</td>`).join('')}</tr>`
                )
                .join('')}
            </tbody>
          </table>
          <div class="footer">
            Official University Academic Record • Student Attendance Management System
          </div>
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      <Button variant="outline" size="sm" onClick={() => setIsOpen(!isOpen)} className="gap-1.5 shadow-sm">
        <Download className="w-3.5 h-3.5 text-primary" />
        <span>Export Report</span>
      </Button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900 z-50 animate-fadeIn space-y-1">
            <button
              onClick={exportPDFPrint}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl dark:text-slate-200 dark:hover:bg-slate-800 transition-all text-left"
            >
              <Printer className="w-4 h-4 text-rose-500" />
              <span>Export PDF / Print</span>
            </button>
            <button
              onClick={exportCSV}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl dark:text-slate-200 dark:hover:bg-slate-800 transition-all text-left"
            >
              <FileText className="w-4 h-4 text-emerald-500" />
              <span>Export CSV File</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
