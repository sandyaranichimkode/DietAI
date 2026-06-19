"use client";

import { useState } from 'react';
import { Download, FileText, Loader2 } from 'lucide-react';

interface ReportData {
  email: string;
  age: number;
  weight: number;
  height: number;
  bmi: number | null;
  calories: number | null;
  goal: string;
  dietPreference: string;
  bodyShape: string | null;
  systolic: number | null;
  diastolic: number | null;
  heartRate: number | null;
  meals: { type: string; name: string; calories: number; protein: number; carbs: number; fats: number }[];
  progressLogs: { weight: number; bmi: number | null; systolic: number | null; diastolic: number | null; heartRate: number | null; healthFlag: string | null; createdAt: Date }[];
  waterGlasses: number;
  sleepHours: number | null;
}

export default function PDFReport({ data }: { data: ReportData }) {
  const [generating, setGenerating] = useState(false);

  const generatePDF = async () => {
    setGenerating(true);
    try {
      const jsPDF = (await import('jspdf')).default;
      const autoTable = (await import('jspdf-autotable')).default;
      
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();

      // Header Banner
      doc.setFillColor(13, 148, 136); // Teal
      doc.rect(0, 0, pageWidth, 45, 'F');
      doc.setFillColor(139, 92, 246); // Violet accent
      doc.rect(0, 42, pageWidth, 3, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(28);
      doc.setFont('helvetica', 'bold');
      doc.text('DietAI', 20, 22);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text('AI-Powered Health & Nutrition Report', 20, 32);
      doc.text(`Generated: ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`, 20, 39);

      // Patient Info
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Patient Overview', 20, 60);
      
      doc.setDrawColor(13, 148, 136);
      doc.setLineWidth(0.5);
      doc.line(20, 63, 80, 63);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const info = [
        ['Email', data.email],
        ['Age', `${data.age} years`],
        ['Weight', `${data.weight} kg`],
        ['Height', `${data.height} cm`],
        ['BMI', `${data.bmi || 'N/A'} (${data.bmi ? (data.bmi < 18.5 ? 'Underweight' : data.bmi < 25 ? 'Normal' : data.bmi < 30 ? 'Overweight' : 'Obese') : 'N/A'})`],
        ['Daily Calories', `${data.calories || 'N/A'} kcal`],
        ['Goal', data.goal.replace('_', ' ')],
        ['Diet', data.dietPreference.replace('_', ' ')],
        ['Body Shape', data.bodyShape || 'Not assessed'],
        ['Water Intake', `${data.waterGlasses} / 8 glasses`],
        ['Sleep', `${data.sleepHours || 'N/A'} hours`],
      ];
      
      autoTable(doc, {
        startY: 68,
        head: [],
        body: info,
        theme: 'plain',
        styles: { fontSize: 10, cellPadding: 3 },
        columnStyles: { 
          0: { fontStyle: 'bold', textColor: [13, 148, 136], cellWidth: 45 },
          1: { textColor: [15, 23, 42] }
        },
        margin: { left: 20 }
      });

      // Vitals
      let currentY = (doc as any).lastAutoTable.finalY + 15;
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Current Vitals', 20, currentY);
      doc.setDrawColor(139, 92, 246);
      doc.line(20, currentY + 3, 70, currentY + 3);

      const vitals = [
        ['Blood Pressure', `${data.systolic || '-'} / ${data.diastolic || '-'} mmHg`],
        ['Heart Rate', `${data.heartRate || '-'} BPM`],
      ];

      autoTable(doc, {
        startY: currentY + 8,
        head: [],
        body: vitals,
        theme: 'plain',
        styles: { fontSize: 11, cellPadding: 4 },
        columnStyles: { 
          0: { fontStyle: 'bold', textColor: [139, 92, 246], cellWidth: 50 },
          1: { textColor: [15, 23, 42], fontSize: 13, fontStyle: 'bold' }
        },
        margin: { left: 20 }
      });

      // Diet Plan Table
      currentY = (doc as any).lastAutoTable.finalY + 15;
      
      if (currentY > 230) { doc.addPage(); currentY = 20; }
      
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text('AI-Generated Diet Plan', 20, currentY);
      doc.setDrawColor(13, 148, 136);
      doc.line(20, currentY + 3, 90, currentY + 3);

      if (data.meals.length > 0) {
        autoTable(doc, {
          startY: currentY + 8,
          head: [['Meal', 'Food Item', 'Kcal', 'Protein', 'Carbs', 'Fats']],
          body: data.meals.map(m => [m.type, m.name, `${m.calories}`, `${m.protein}g`, `${m.carbs}g`, `${m.fats}g`]),
          headStyles: { fillColor: [13, 148, 136], textColor: 255, fontStyle: 'bold' },
          alternateRowStyles: { fillColor: [240, 253, 250] },
          styles: { fontSize: 9, cellPadding: 4 },
          margin: { left: 20 }
        });
      }

      // Progress Log
      if (data.progressLogs.length > 0) {
        currentY = (doc as any).lastAutoTable.finalY + 15;
        if (currentY > 230) { doc.addPage(); currentY = 20; }

        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('Health Progress Timeline', 20, currentY);
        doc.setDrawColor(139, 92, 246);
        doc.line(20, currentY + 3, 95, currentY + 3);

        autoTable(doc, {
          startY: currentY + 8,
          head: [['Date', 'Weight', 'BMI', 'BP', 'HR', 'Flag']],
          body: data.progressLogs.slice(0, 10).map(l => [
            new Date(l.createdAt).toLocaleDateString('en-IN'),
            `${l.weight} kg`,
            `${l.bmi || '-'}`,
            `${l.systolic || '-'}/${l.diastolic || '-'}`,
            `${l.heartRate || '-'}`,
            l.healthFlag?.split(' ')[0] || 'Optimal'
          ]),
          headStyles: { fillColor: [139, 92, 246], textColor: 255, fontStyle: 'bold' },
          alternateRowStyles: { fillColor: [245, 243, 255] },
          styles: { fontSize: 9, cellPadding: 3 },
          margin: { left: 20 }
        });
      }

      // Footer
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFillColor(241, 245, 249);
        doc.rect(0, doc.internal.pageSize.getHeight() - 15, pageWidth, 15, 'F');
        doc.setFontSize(8);
        doc.setTextColor(100, 116, 139);
        doc.text(`DietAI Health Report  •  Page ${i} of ${pageCount}  •  Confidential`, pageWidth / 2, doc.internal.pageSize.getHeight() - 6, { align: 'center' });
      }

      doc.save(`DietAI_Report_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (err) {
      console.log("PDF generation error:", err);
      alert("Failed to generate PDF.");
    }
    setGenerating(false);
  };

  return (
    <button
      onClick={generatePDF}
      disabled={generating}
      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-teal-600 text-white font-bold rounded-2xl hover:shadow-xl hover:shadow-primary-500/30 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
    >
      {generating ? <Loader2 className="w-5 h-5 animate-spin" /> : <FileText className="w-5 h-5" />}
      {generating ? 'Generating...' : 'Download PDF Report'}
    </button>
  );
}
