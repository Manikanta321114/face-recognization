import { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, Check, RefreshCw, Loader2, UserPlus } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const FaceRegistration = () => {
  const webcamRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', msg: string }

  const capture = useCallback(() => {
    if (webcamRef.current) {
      const image = webcamRef.current.getScreenshot();
      setImageSrc(image);
      setStatus(null);
    }
  }, [webcamRef]);

  const retake = () => {
    setImageSrc(null);
    setStatus(null);
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageSrc(reader.result);
        setStatus(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const submitFace = async () => {
    if (!imageSrc) return;
    setLoading(true);
    setStatus(null);

    try {
      const res = await api.post('/face/register', { image: imageSrc });
      setStatus({ type: 'success', msg: res.data.message });
    } catch (err) {
      setStatus({ type: 'error', msg: err.response?.data?.detail || 'Failed to register face.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex flex-col items-center">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center justify-center">
            <UserPlus className="w-8 h-8 mr-3 text-primary" />
            AI Face Setup
          </h1>
          <p className="text-gray-400">Position your face inside the circle and ensure good lighting.</p>
        </div>

        <div className="glass-card p-6 w-full max-w-xl flex flex-col items-center relative overflow-hidden">
          {/* Decorative neon effects */}
          <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/20 rounded-full blur-[60px]"></div>
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-secondary/20 rounded-full blur-[60px]"></div>

          <div className="relative z-10 w-full aspect-video sm:aspect-square bg-black rounded-xl overflow-hidden border border-white/10 mb-6 flex items-center justify-center">
            {imageSrc ? (
              <img src={imageSrc} alt="Captured face" className="w-full h-full object-cover" />
            ) : (
              <>
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  videoConstraints={{ facingMode: "user", width: 640, height: 480 }}
                  className="w-full h-full object-cover"
                  onUserMediaError={() => setStatus({ type: 'error', msg: 'Camera access denied or device not found.' })}
                />
                
                {/* Circular Face Guide Overlay */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full border-4 border-dashed border-primary/60 animate-[spin_10s_linear_infinite]"></div>
                  <div className="absolute inset-0 border-[40px] border-black/40 rounded-full scale-[2.0]"></div>
                </div>
              </>
            )}
          </div>

          {status && (
            <div className={`w-full p-4 rounded-lg mb-6 text-sm font-medium border ${status.type === 'success' ? 'bg-accent/10 border-accent/30 text-accent' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
              {status.msg}
            </div>
          )}

          <div className="flex flex-col space-y-4 z-10 w-full items-center">
            {!imageSrc ? (
              <div className="flex space-x-4">
                <button onClick={capture} className="btn-primary flex items-center">
                  <Camera className="w-5 h-5 mr-2" /> Capture Face
                </button>
                <label className="btn-secondary flex items-center cursor-pointer">
                  Upload Image
                  <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
                </label>
              </div>
            ) : (
              <div className="flex space-x-4">
                <button onClick={retake} disabled={loading} className="btn-secondary flex items-center">
                  <RefreshCw className="w-5 h-5 mr-2" /> Retake
                </button>
                <button onClick={submitFace} disabled={loading} className="btn-primary flex items-center">
                  {loading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Check className="w-5 h-5 mr-2" />} 
                  Save Face
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default FaceRegistration;
