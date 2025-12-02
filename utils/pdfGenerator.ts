import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { calculateMetrics } from './calculations';
import { PricingConfig } from '../types';

export const generatePDF = (currentUnits: number, pricing: PricingConfig) => {
  const doc = new jsPDF();
  const metrics = calculateMetrics(currentUnits, pricing);
  
  // Color Palette
  const colors = {
    primary: [30, 41, 59], // Slate 800
    accent: [37, 99, 235], // Blue 600
    success: [5, 150, 105], // Emerald 600
    light: [241, 245, 249], // Slate 100
    white: [255, 255, 255]
  };

  // --- Header ---
  // Background Band
  doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
  doc.rect(0, 0, 210, 40, 'F');

  // Logo / Title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('SATECH', 15, 20);
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184); // Slate 400
  doc.text('PARTNER PROFIT SIMULATOR', 15, 28);

  // Date
  doc.setFontSize(10);
  doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 195, 20, { align: 'right' });
  doc.text('ID Simulación: ' + Math.random().toString(36).substr(2, 9).toUpperCase(), 195, 26, { align: 'right' });

  let yPos = 55;

  // --- Executive Summary Section ---
  doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Resumen de Proyección', 15, yPos);
  
  doc.setDrawColor(203, 213, 225); // Slate 300
  doc.line(15, yPos + 2, 195, yPos + 2);
  
  yPos += 15;

  // Scenario Cards (Simulating a card layout with tables)
  const marginX = 15;
  
  autoTable(doc, {
    startY: yPos,
    head: [['Unidades Activas', 'Ingreso Mensual', 'Utilidad Neta']],
    body: [[
      `${currentUnits} GPS`,
      `$${metrics.totalClientRent.toLocaleString()}`,
      `$${metrics.totalPartnerProfit.toLocaleString()}`
    ]],
    theme: 'grid',
    headStyles: {
      fillColor: colors.primary,
      textColor: colors.white,
      fontStyle: 'bold',
      halign: 'center',
      minCellHeight: 12
    },
    bodyStyles: {
      fillColor: colors.white,
      textColor: colors.primary,
      fontSize: 14,
      halign: 'center',
      minCellHeight: 15,
      fontStyle: 'bold'
    },
    columnStyles: {
      2: { textColor: colors.success, fontSize: 16 } // Make Profit Green and Larger
    },
    margin: { left: marginX, right: marginX }
  });

  yPos = (doc as any).lastAutoTable.finalY + 15;

  // --- Financial Detail Section ---
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
  doc.text('Desglose Financiero Mensual', 15, yPos);
  
  yPos += 8;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Análisis detallado basado en el volumen actual de unidades operativas.', 15, yPos);
  
  yPos += 5;

  autoTable(doc, {
    startY: yPos,
    body: [
      ['Precio de Renta a Cliente', `$${pricing.CLIENT_RENTAL_PRICE.toFixed(2)}`, 'Precio sugerido al cliente final'],
      ['Costo Plataforma SATECH', `($${metrics.satechRentPerUnit.toFixed(2)})`, `Tarifa preferencial nivel ${metrics.currentTierName}`],
      ['Utilidad por Unidad', `$${metrics.partnerProfitPerUnit.toFixed(2)}`, 'Margen neto antes de impuestos'],
      ['TOTAL UNIDADES', `${currentUnits}`, 'Dispositivos activos en plataforma'],
      ['TOTAL UTILIDAD', `$${metrics.totalPartnerProfit.toLocaleString()}`, 'Ganancia mensual recurrente']
    ],
    theme: 'striped',
    styles: { fontSize: 10, cellPadding: 5 },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 70 },
      1: { halign: 'right', fontStyle: 'bold', cellWidth: 40 },
      2: { fontStyle: 'italic', textColor: [100, 116, 139] }
    },
    alternateRowStyles: { fillColor: colors.light }
  });

  yPos = (doc as any).lastAutoTable.finalY + 20;

  // --- The Tabulator (Pricing Tiers) ---
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
  doc.text('Tabulador de Rentabilidad SATECH', 15, yPos);

  yPos += 8;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('A medida que escalas tu flota, tu costo disminuye y tu margen aumenta automáticamente.', 15, yPos);

  yPos += 5;

  // Data for Tiers
  const tableData = [
    {
      level: 'Nivel Inicial',
      range: `1 - ${pricing.TIER_1.LIMIT} Unidades`,
      cost: `$${pricing.TIER_1.SATECH_RENT}`,
      profit: `$${pricing.CLIENT_RENTAL_PRICE - pricing.TIER_1.SATECH_RENT}`,
      margin: `${((pricing.CLIENT_RENTAL_PRICE - pricing.TIER_1.SATECH_RENT)/pricing.CLIENT_RENTAL_PRICE * 100).toFixed(1)}%`
    },
    {
      level: 'Nivel Intermedio',
      range: `${pricing.TIER_1.LIMIT + 1} - ${pricing.TIER_2.LIMIT} Unidades`,
      cost: `$${pricing.TIER_2.SATECH_RENT}`,
      profit: `$${pricing.CLIENT_RENTAL_PRICE - pricing.TIER_2.SATECH_RENT}`,
      margin: `${((pricing.CLIENT_RENTAL_PRICE - pricing.TIER_2.SATECH_RENT)/pricing.CLIENT_RENTAL_PRICE * 100).toFixed(1)}%`
    },
    {
      level: 'Nivel Avanzado',
      range: `${pricing.TIER_2.LIMIT + 1}+ Unidades`,
      cost: `$${pricing.TIER_3.SATECH_RENT}`,
      profit: `$${pricing.CLIENT_RENTAL_PRICE - pricing.TIER_3.SATECH_RENT}`,
      margin: `${((pricing.CLIENT_RENTAL_PRICE - pricing.TIER_3.SATECH_RENT)/pricing.CLIENT_RENTAL_PRICE * 100).toFixed(1)}%`
    }
  ];

  autoTable(doc, {
    startY: yPos,
    head: [['Nivel de Partner', 'Rango de Flota', 'Costo SATECH', 'Tu Utilidad (u)', 'Margen %']],
    body: tableData.map(row => [row.level, row.range, row.cost, row.profit, row.margin]),
    theme: 'grid',
    headStyles: {
      fillColor: colors.accent,
      textColor: colors.white,
      halign: 'center',
      fontStyle: 'bold'
    },
    bodyStyles: {
      halign: 'center',
      fontSize: 11,
      cellPadding: 6
    },
    columnStyles: {
      0: { halign: 'left', fontStyle: 'bold' },
      3: { textColor: colors.success, fontStyle: 'bold' }
    }
  });

  // --- Footer ---
  const pageHeight = doc.internal.pageSize.height;
  
  doc.setFillColor(colors.light[0], colors.light[1], colors.light[2]);
  doc.rect(0, pageHeight - 30, 210, 30, 'F');
  
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('Este documento es una simulación financiera y no representa un contrato vinculante.', 105, pageHeight - 20, { align: 'center' });
  
  doc.setFontSize(9);
  doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
  doc.setFont('helvetica', 'bold');
  doc.text('SATECH GPS Solutions | www.satech.com | contacto@satech.com', 105, pageHeight - 12, { align: 'center' });

  // Save
  doc.save(`SATECH_Proyeccion_Rentabilidad_${currentUnits}u.pdf`);
};
