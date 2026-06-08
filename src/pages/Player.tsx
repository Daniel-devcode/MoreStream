import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Maximize, Play, Pause, Volume2, SkipForward, SkipBack, VolumeX } from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';
import { MOCK_CONTENT } from '../lib/mockData';
import { useContinueWatching } from '../lib/useUserData';

const formatTime = (timeInSeconds: number) => {
  if (isNaN(timeInSeconds)) return '0:00';
  const hours = Math.floor(timeInSeconds / 3600);
  const minutes = Math.floor((timeInSeconds % 3600) / 60);
  const seconds = Math.floor(timeInSeconds % 60);

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export default function Player() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);
  const { addToContinueWatching } = useContinueWatching();
  
  const content = MOCK_CONTENT.find(item => item.id === id);

  useEffect(() => {
    if (id) {
      addToContinueWatching(id);
    }
  }, [id, addToContinueWatching]);

  useEffect(() => {
    if (!videoRef.current) return;
    
    const video = videoRef.current;

    if (isPlaying) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          if (error.name !== 'AbortError') {
            setIsPlaying(false);
          }
        });
      }
    } else {
      video.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handleLoadedMetadata = () => setDuration(video.duration);

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, []);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };
  
  const toggleMute = () => {
    if (videoRef.current) {
      const newMuted = !isMuted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
      if (newMuted) {
        setVolume(0);
      } else {
        setVolume(videoRef.current.volume || 1);
      }
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || !videoRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const newTime = pos * duration;
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!volumeRef.current || !videoRef.current) return;
    const rect = volumeRef.current.getBoundingClientRect();
    const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    videoRef.current.volume = pos;
    setVolume(pos);
    setIsMuted(pos === 0);
    videoRef.current.muted = pos === 0;
  };

  const skipForward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime += 10;
    }
  };

  const skipBackward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime -= 10;
    }
  };

  const progressPercentage = duration ? (currentTime / duration) * 100 : 0;
  const volumePercentage = volume * 100;

  return (
    <div className="fixed inset-0 z-[100] bg-black text-white flex flex-col group">
      {/* Video Area */}
      <div className="flex-1 relative flex items-center justify-center bg-black">
        {content?.videoUrl && !hasError ? (
          <video 
            key={content?.id || 'fallback'}
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-contain"
            src={content?.videoUrl}
            poster={content?.bannerImage || content?.coverImage}
            autoPlay
            onEnded={() => setIsPlaying(false)}
            onClick={togglePlay}
            onError={() => {
              setHasError(true);
            }}
          >
            Seu navegador não suporta a tag de vídeo.
          </video>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 p-6 text-center">
             <div className="w-16 h-16 mb-4 text-white/50 animate-pulse">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full">
                 <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
               </svg>
             </div>
             <h2 className="text-2xl font-semibold mb-2">Conteúdo Indisponível</h2>
             <p className="text-gray-400 max-w-md">
               No momento, o vídeo oficial não está disponível no catálogo com esse link.
             </p>
          </div>
        )}

        {/* Controls Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 pointer-events-none">
          
          {/* Top Bar */}
          <div className="flex justify-between items-center pointer-events-auto">
            <button 
              onClick={() => navigate(-1)}
              className="p-3 hover:bg-white/10 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="font-medium text-lg">{content?.title || 'MoreStream Player'}</div>
            <div className="w-12"></div> {/* Spacer */}
          </div>

          {/* Bottom Bar */}
          <div className="space-y-4 pointer-events-auto">
            {/* Progress Bar */}
            <div 
              ref={progressRef}
              className="w-full h-1.5 bg-white/20 rounded-full relative cursor-pointer group/progress py-1"
              onClick={handleProgressClick}
            >
              <div 
                className="absolute top-1 left-0 h-1.5 bg-brand rounded-full"
                style={{ width: `${progressPercentage}%` }}
              ></div>
              <div 
                className="absolute top-1/2 -mt-2 w-4 h-4 bg-white border-2 border-brand rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity"
                style={{ left: `calc(${progressPercentage}% - 8px)` }}
              ></div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center px-2 gap-4 sm:gap-0">
              <div className="flex items-center gap-4 md:gap-6">
                <button onClick={skipBackward} className="hover:text-brand transition-colors" title="Voltar 10s">
                  <SkipBack className="w-5 h-5 md:w-6 md:h-6 fill-current" />
                </button>
                <button 
                  onClick={togglePlay}
                  className="hover:scale-110 transition-transform"
                >
                  {isPlaying ? <Pause className="w-6 h-6 md:w-8 md:h-8 fill-current" /> : <Play className="w-6 h-6 md:w-8 md:h-8 fill-current" />}
                </button>
                <button onClick={skipForward} className="hover:text-brand transition-colors" title="Avançar 10s">
                  <SkipForward className="w-5 h-5 md:w-6 md:h-6 fill-current" />
                </button>
                <div className="hidden sm:flex items-center gap-2">
                  <button onClick={toggleMute} className="hover:text-brand transition-colors">
                    {isMuted ? <VolumeX className="w-5 h-5 md:w-6 md:h-6" /> : <Volume2 className="w-5 h-5 md:w-6 md:h-6" />}
                  </button>
                  <div 
                    ref={volumeRef}
                    onClick={handleVolumeClick}
                    className="w-20 md:w-24 h-4 flex items-center cursor-pointer relative"
                  >
                     <div className="w-full h-1 bg-white/20 rounded-full absolute pointer-events-none"></div>
                     <div 
                       className="h-1 bg-white rounded-full absolute pointer-events-none"
                       style={{ width: `${isMuted ? 0 : volumePercentage}%` }}
                     ></div>
                  </div>
                </div>
                <span className="text-[10px] md:text-sm font-variant-numeric">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>
              
              <div className="flex items-center gap-4 md:gap-6">
                 <button className="text-[10px] md:text-sm font-medium hover:text-brand transition-colors">Episódios</button>
                 <button className="text-[10px] md:text-sm font-medium hover:text-brand transition-colors">Legendas</button>
                 <button className="hover:text-brand transition-colors" onClick={() => {
                   if (!document.fullscreenElement) {
                     videoRef.current?.requestFullscreen();
                   } else {
                     document.exitFullscreen();
                   }
                 }}>
                   <Maximize className="w-5 h-5 md:w-6 md:h-6" />
                 </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
