import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export class PDFGenerator {
  static async generateFromHTML(elementId: string, filename: string = 'resume.pdf'): Promise<void> {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Element not found');
    }

    // Create canvas from HTML
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    const imgX = (pdfWidth - imgWidth * ratio) / 2;
    const imgY = 0;

    pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
    pdf.save(filename);
  }

  static generatePDF(resume: any, filename: string = 'resume.pdf'): void {
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    let yPos = 20;
    const lineHeight = 7;
    const margin = 20;
    const maxWidth = 170;

    // Helper function to add text with word wrap
    const addText = (text: string, fontSize: number = 11, isBold: boolean = false) => {
      pdf.setFontSize(fontSize);
      if (isBold) {
        pdf.setFont('helvetica', 'bold');
      } else {
        pdf.setFont('helvetica', 'normal');
      }
      
      const lines = pdf.splitTextToSize(text, maxWidth);
      lines.forEach((line: string) => {
        if (yPos > 280) {
          pdf.addPage();
          yPos = 20;
        }
        pdf.text(line, margin, yPos);
        yPos += lineHeight;
      });
    };

    // Add name
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    pdf.text(resume.name, margin, yPos);
    yPos += 10;

    // Add contact
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(resume.contact, margin, yPos);
    yPos += 10;

    // Add sections
    const sections = [
      { title: 'PROFESSIONAL SUMMARY', content: resume.summary },
      { title: 'EXPERIENCE', content: resume.experience },
      { title: 'EDUCATION', content: resume.education },
      { title: 'SKILLS', content: resume.skills }
    ];

    sections.forEach(section => {
      if (section.content && section.content.trim()) {
        // Add section title
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(33, 37, 41);
        pdf.text(section.title, margin, yPos);
        yPos += 2;
        
        // Add line under title
        pdf.setDrawColor(59, 130, 246);
        pdf.setLineWidth(0.5);
        pdf.line(margin, yPos, margin + 50, yPos);
        yPos += 8;

        // Add content
        pdf.setTextColor(0, 0, 0);
        addText(section.content, 11, false);
        yPos += 5;
      }
    });

    pdf.save(filename);
  }
}
