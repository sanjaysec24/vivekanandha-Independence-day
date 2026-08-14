import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface TicketQRCodeProps {
  studentName: string;
  className: string;
  ticketId: string;
  size?: number;
}

export const TicketQRCode: React.FC<TicketQRCodeProps> = ({
  studentName,
  className,
  ticketId,
  size = 82,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const qrContent = `VIVEKANANDHA SCHOOL – UTR
80th Independence Day Celebration 2026

Student Name: ${studentName}
Class: ${className}
Ticket ID: ${ticketId}

Status: VALID FREEDOM PASS`;

  useEffect(() => {
    let isMounted = true;
    QRCode.toDataURL(qrContent, {
      width: size * 2.5, // High DPI render for crisp scannability
      margin: 1.5,
      color: {
        dark: '#030712', // rich dark navy/black
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (isMounted) {
          setQrDataUrl(url);
        }
      })
      .catch((err) => {
        console.error('Error generating QR code', err);
      });

    return () => {
      isMounted = false;
    };
  }, [qrContent, size]);

  return (
    <div className="flex flex-col items-center shrink-0">
      {/* QR Code Container with crisp white card & border */}
      <div className="p-1 bg-white rounded-lg shadow-sm border border-amber-400/40 flex items-center justify-center">
        {qrDataUrl ? (
          <img
            src={qrDataUrl}
            alt={`QR Code for Ticket ${ticketId}`}
            style={{ width: size, height: size }}
            className="rounded object-contain"
          />
        ) : (
          <div
            style={{ width: size, height: size }}
            className="flex items-center justify-center bg-slate-100 rounded text-slate-400 text-[8px]"
          >
            Generating...
          </div>
        )}
      </div>

      {/* Label Below QR */}
      <span className="text-[7.5px] sm:text-[8px] font-mono font-bold tracking-wider text-amber-300/90 uppercase mt-1 text-center whitespace-nowrap">
        SCAN FOR ENTRY
      </span>
    </div>
  );
};
