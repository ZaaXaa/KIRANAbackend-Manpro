import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

export default function QRScanner({ onScan, onClose }) {
  const qrRef = useRef(null);
  const [error, setError] = useState('');
  const [starting, setStarting] = useState(true);

  useEffect(() => {
    let active = true;
    const readerId = 'kirana-qr-reader';
    const html5QrCode = new Html5Qrcode(readerId);
    qrRef.current = html5QrCode;

    const startCamera = async () => {
      try {
        const cameras = await Html5Qrcode.getCameras();
        if (!active) return;
        if (!cameras || cameras.length === 0) {
          setError('Tidak ada kamera yang terdeteksi di perangkat ini.');
          setStarting(false);
          return;
        }
        const preferred =
          cameras.find((c) => /back|rear|environment/i.test(c.label)) || cameras[0];

        await html5QrCode.start(
          preferred.id,
          { fps: 10, qrbox: { width: 220, height: 220 } },
          (decodedText) => {
            if (!active) return;
            active = false;
            html5QrCode
              .stop()
              .then(() => html5QrCode.clear())
              .catch(() => {})
              .finally(() => onScan(decodedText));
          },
          () => {}
        );
        if (active) setStarting(false);
      } catch (err) {
        if (active) {
          setError(err?.message || 'Gagal membuka kamera. Pastikan tidak sedang dipakai aplikasi lain.');
          setStarting(false);
        }
      }
    };

    startCamera();

    return () => {
      active = false;
      if (qrRef.current && qrRef.current.isScanning) {
        qrRef.current
          .stop()
          .then(() => qrRef.current.clear())
          .catch(() => {});
      }
    };
  }, [onScan]);

  return (
    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
      {starting && !error && (
        <p className="mb-2 text-center text-xs text-slate-500">Membuka kamera...</p>
      )}
      {error && (
        <p className="mb-2 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</p>
      )}
      <div id="kirana-qr-reader" className="min-h-[220px] w-full overflow-hidden rounded-lg bg-black/5" />
      <button
        type="button"
        onClick={onClose}
        className="btn-secondary mt-3 w-full !py-2 text-xs"
      >
        Tutup Kamera
      </button>
    </div>
  );
}
