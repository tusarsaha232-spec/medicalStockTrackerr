import React, { useEffect, useRef, useState } from 'react';
import { Download, Pill, Syringe, Droplets, Tablets } from 'lucide-react';

interface QRCodeGeneratorProps {
  data: string;
  medicine: any;
}

const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({ data, medicine }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [qrCode, setQrCode] = useState<string>('');

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'tablet':
      case 'capsule':
        return Tablets;
      case 'injection':
        return Syringe;
      case 'syrup':
      case 'liquid':
        return Droplets;
      default:
        return Pill;
    }
  };

  const getStockColor = (stock: number) => {
    if (stock === 0) return '#ef4444'; // red
    if (stock < 10) return '#f59e0b'; // yellow
    return '#10b981'; // green
  };

  useEffect(() => {
    generateQR();
  }, [data, medicine]);

  const generateQR = async () => {
    try {
      // Simple QR code generation using canvas
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Set canvas size
      canvas.width = 200;
      canvas.height = 200;

      // Create a simple pattern (this is a mock QR code for demonstration)
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, 200, 200);

      // Create QR-like pattern
      for (let i = 0; i < 20; i++) {
        for (let j = 0; j < 20; j++) {
          if (Math.random() > 0.5) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(i * 10, j * 10, 10, 10);
          }
        }
      }

      // Add corner squares (typical QR code markers)
      ctx.fillStyle = '#000000';
      // Top-left
      ctx.fillRect(0, 0, 70, 70);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(10, 10, 50, 50);
      ctx.fillStyle = '#000000';
      ctx.fillRect(20, 20, 30, 30);

      // Top-right
      ctx.fillStyle = '#000000';
      ctx.fillRect(130, 0, 70, 70);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(140, 10, 50, 50);
      ctx.fillStyle = '#000000';
      ctx.fillRect(150, 20, 30, 30);

      // Bottom-left
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 130, 70, 70);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(10, 140, 50, 50);
      ctx.fillStyle = '#000000';
      ctx.fillRect(20, 150, 30, 30);

      // Add center icon
      const TypeIcon = getTypeIcon(medicine.type);
      const centerX = 85;
      const centerY = 85;
      const iconSize = 30;

      // Draw background circle for icon
      ctx.fillStyle = getStockColor(medicine.stock);
      ctx.beginPath();
      ctx.arc(centerX + 15, centerY + 15, 18, 0, 2 * Math.PI);
      ctx.fill();

      // Convert canvas to data URL
      const dataURL = canvas.toDataURL();
      setQrCode(dataURL);
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  };

  const downloadQR = () => {
    if (qrCode) {
      const link = document.createElement('a');
      link.download = `${medicine.name.replace(/\s+/g, '_')}_QR.png`;
      link.href = qrCode;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="text-center">
      <div className="relative inline-block">
        <canvas
          ref={canvasRef}
          className="rounded-lg shadow-lg"
          style={{ display: qrCode ? 'none' : 'block' }}
        />
        {qrCode && (
          <div 
            className="rounded-lg shadow-lg border-4 inline-block"
            style={{ 
              borderColor: getStockColor(medicine.stock),
              borderStyle: 'solid'
            }}
          >
            <img 
              src={qrCode} 
              alt={`QR Code for ${medicine.name}`}
              className="rounded"
            />
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white"
              style={{ backgroundColor: getStockColor(medicine.stock) }}
            >
              {React.createElement(getTypeIcon(medicine.type), { 
                size: 16,
                className: "text-white" 
              })}
            </div>
          </div>
        )}
      </div>
      
      <button
        onClick={downloadQR}
        disabled={!qrCode}
        className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg mx-auto transition-colors"
      >
        <Download className="w-4 h-4" />
        Download QR
      </button>
    </div>
  );
};

export default QRCodeGenerator;