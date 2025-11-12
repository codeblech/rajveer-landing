import { useNavigate } from 'react-router-dom';
import ModelViewer from '../components/ModelViewer';
import { X } from 'lucide-react';

const ModelPage = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 w-screen h-screen flex">
      {/* Left side - Optional text content overlay */}
      <div className="absolute top-8 left-8 z-20">
        <button
          onClick={() => navigate('/')}
          className="p-3 bg-white/20 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/30 transition-all duration-300 cursor-pointer"
          aria-label="Go back"
        >
          <X className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Right side - Full height model viewer with transparent background */}
      <div className="absolute right-0 top-0 w-full md:w-1/2 h-full">
        <ModelViewer
          url="/pulsar.glb"
          width="100%"
          height="100%"
          defaultRotationX={-20}
          defaultRotationY={20}
          modelXOffset={0}
          modelYOffset={0}
          defaultZoom={3}
          minZoomDistance={2}
          maxZoomDistance={7}
          enableMouseParallax={false}
          enableManualRotation={true}
          enableHoverRotation={false}
          enableManualZoom={true}
          // ambientIntensity={0.5}
          // keyLightIntensity={1.2}
          // fillLightIntensity={0.6}
          // rimLightIntensity={0.9}
          environmentPreset="city"
          autoFrame={false}
          showScreenshotButton={false}
          fadeIn={false}
          autoRotate={false}
          autoRotateSpeed={0}
        />
      </div>

      {/* Optional text overlay on top of model - you can add content here */}
      <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center md:justify-start px-8">
        <div className="max-w-lg pointer-events-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
            Chains and Sprockets
          </h1>
          <p className="text-xl text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            Experience a floating feeling with our advanced chain and sprocket kits, designed to enhance performance and aesthetics.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ModelPage;
