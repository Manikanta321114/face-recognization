import { useState, useRef, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Webcam from 'react-webcam';
import { ScanFace, ShieldAlert, ShieldCheck, Loader2 } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const FaceScanner = () => {
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('event_id');
  const webcamRef = useRef(null);
  
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null); // { success: boolean, message: string }
  const [cooldown, setCooldown] = useState(false);

  const scanFace = useCallback(async () => {
    if (!webcamRef.current || cooldown || scanning || !eventId) return;
    
    // Ensure video is ready
    if (webcamRef.current.video.readyState !== 4) return;
    
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) return;

    setScanning(true);
    try {
      const res = await api.post(`/face/verify`, { event_id: parseInt(eventId), image: imageSrc });
      setResult({ success: res.data.success, message: res.data.message });
      
      // Cooldown to read result
      setCooldown(true);
      setTimeout(() => {
        setResult(null);
        setCooldown(false);
      }, 4000);

    } catch (err) {
      setResult({ success: false, message: err.response?.data?.message || 'Verification Error. Please ensure good lighting.' });
      setCooldown(true);
      setTimeout(() => {
        setResult(null);
        setCooldown(false);
      }, 4000);
    } finally {
      setScanning(false);
    }
  }, [webcamRef, cooldown, scanning, eventId]);

  // Auto-scan interval (every 2.5 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!cooldown && !scanning) {
        scanFace();
      }
    }, 2500);
    return () => clearInterval(interval);
  }, [scanFace, cooldown, scanning]);

  const handleTestUpload = async (e) => {
    const file = e.target.files[0];
    if (file && eventId) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        setScanning(true);
        try {
          const res = await api.post(`/face/verify`, { event_id: parseInt(eventId), image: reader.result });
          setResult({ success: res.data.success, message: res.data.message });
        } catch (err) {
          setResult({ success: false, message: err.response?.data?.message || 'Verification Error' });
        } finally {
          setScanning(false);
          setCooldown(true);
          setTimeout(() => { setResult(null); setCooldown(false); }, 4000);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  if (!eventId) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-red-400">
          Error: No event_id provided for scanner kiosk.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex flex-col overflow-hidden">
      {/* Fullscreen Kiosk Mode */}
      <div className="flex-1 relative flex flex-col items-center justify-center">
        
        {/* Webcam feed filling the screen */}
        <div className="absolute inset-0 opacity-50">
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={{ facingMode: "user", width: 640, height: 480 }}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Futuristic Scanner Overlay */}
        <div className="relative z-10 w-full max-w-lg aspect-[3/4] border-2 border-secondary/50 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.2)] bg-black/30 backdrop-blur-[2px]">
          
          {/* Scanning Animation line */}
          {!result && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-secondary shadow-[0_0_20px_#06B6D4] animate-[scan_2.5s_ease-in-out_infinite]"></div>
          )}

          {/* Target Reticle */}
          {!result && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-64 border-2 border-primary/40 rounded-full flex items-center justify-center relative">
                <div className="w-full h-full border-[3px] border-dashed border-primary/60 rounded-full animate-[spin_10s_linear_infinite]"></div>
                {/* Crosshairs */}
                <div className="absolute top-1/2 -left-4 w-8 h-[2px] bg-primary/50"></div>
                <div className="absolute top-1/2 -right-4 w-8 h-[2px] bg-primary/50"></div>
                <div className="absolute -top-4 left-1/2 h-8 w-[2px] bg-primary/50"></div>
                <div className="absolute -bottom-4 left-1/2 h-8 w-[2px] bg-primary/50"></div>
              </div>
            </div>
          )}

          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center pointer-events-none">
            {result ? (
              <div className={`flex flex-col items-center animate-in zoom-in duration-300 ${result.success ? 'text-accent' : 'text-red-500'}`}>
                {result.success ? <ShieldCheck className="w-24 h-24 mb-6 shadow-[0_0_30px_rgba(16,185,129,0.5)] rounded-full bg-black/50" /> : <ShieldAlert className="w-24 h-24 mb-6 shadow-[0_0_30px_rgba(239,68,68,0.5)] rounded-full bg-black/50" />}
                <h2 className="text-3xl font-bold mb-2 uppercase tracking-widest bg-black/50 px-4 py-1 rounded">{result.success ? 'Access Granted' : 'Access Denied'}</h2>
                <p className="text-xl font-medium bg-black/50 px-4 py-1 rounded mt-2">{result.message}</p>
              </div>
            ) : (
              <div className="flex flex-col items-center mt-auto mb-10">
                <h2 className="text-2xl font-bold text-secondary uppercase tracking-widest bg-black/60 px-4 py-1 rounded">Center Your Face</h2>
                <p className="mt-2 text-sm text-white/80 bg-black/60 px-4 py-1 rounded">Look directly into the camera</p>
                {scanning && (
                  <div className="mt-4 flex items-center text-primary font-bold bg-black/60 px-4 py-2 rounded-full animate-pulse">
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Extracting Features...
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Corner brackets for futuristic UI */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-secondary/80 rounded-tl-xl m-4"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-secondary/80 rounded-tr-xl m-4"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-secondary/80 rounded-bl-xl m-4"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-secondary/80 rounded-br-xl m-4"></div>
        </div>

        {/* Fallback upload for testing environments without webcam */}
        <div className="absolute bottom-4 right-4 z-50">
          <label className="px-4 py-2 bg-black/50 border border-secondary/30 text-secondary rounded-lg text-xs cursor-pointer hover:bg-secondary/20 transition-colors backdrop-blur-sm">
            Manual Upload
            <input type="file" accept="image/*" className="hidden" onChange={handleTestUpload} />
          </label>
        </div>
      </div>

      <style jsx="true">{`
        @keyframes scan {
          0% { transform: translateY(0); }
          50% { transform: translateY(100vh); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default FaceScanner;
