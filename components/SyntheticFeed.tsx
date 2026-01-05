
import React, { useRef, useEffect, useState } from 'react';
import { Camera, Alert } from '../types';
import { Video, ShieldAlert, Eye, EyeOff } from 'lucide-react';

interface Props {
  camera: Camera;
  isPlaying: boolean;
  privacyMode: boolean; // If true, blur faces/people
  onFrameUpdate?: () => void;
}

const SyntheticFeed: React.FC<Props> = ({ camera, isPlaying, privacyMode }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Fix: Provide initial value to satisfy TypeScript useRef signature and fix "Expected 1 arguments, but got 0"
  const animationRef = useRef<number | undefined>(undefined);
  
  // Simulation state
  const objects = useRef([
    { x: 50, y: 50, dx: 1, dy: 0.5, w: 40, h: 80, color: '#e2e8f0', type: 'Person' },
    { x: 200, y: 150, dx: -0.5, dy: 0.2, w: 50, h: 90, color: '#cbd5e1', type: 'Person' }
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      if (!isPlaying) return;

      // Clear bg
      ctx.fillStyle = '#1e293b'; // Slate 800
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw grid (floor)
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      for(let i=0; i<canvas.width; i+=40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }

      // Update and draw objects
      objects.current.forEach(obj => {
        // Move
        obj.x += obj.dx;
        obj.y += obj.dy;

        // Bounce
        if(obj.x < 0 || obj.x + obj.w > canvas.width) obj.dx *= -1;
        if(obj.y < 0 || obj.y + obj.h > canvas.height) obj.dy *= -1;

        // Draw Object
        ctx.fillStyle = obj.color;
        
        if (privacyMode) {
          // Draw blurred entity
          ctx.filter = 'blur(8px)';
          ctx.fillRect(obj.x, obj.y, obj.w, obj.h);
          ctx.filter = 'none';
          
          // Draw bounding box only (no identity)
          ctx.strokeStyle = '#3b82f6'; // Blue
          ctx.lineWidth = 2;
          ctx.strokeRect(obj.x - 5, obj.y - 5, obj.w + 10, obj.h + 10);
        } else {
          // Draw "Clear" entity (still abstract for synthetic demo)
          ctx.fillRect(obj.x, obj.y, obj.w, obj.h);
          
          // Draw "Head"
          ctx.fillStyle = '#94a3b8';
          ctx.fillRect(obj.x + 10, obj.y + 5, 20, 20);
          
          // Red bounding box for "identified as anomaly"
          ctx.strokeStyle = '#ef4444'; // Red
          ctx.lineWidth = 2;
          ctx.strokeRect(obj.x, obj.y, obj.w, obj.h);
        }
      });

      // Overlay text
      ctx.fillStyle = '#fff';
      ctx.font = '12px monospace';
      ctx.fillText(`${camera.name} [LIVE]`, 10, 20);
      ctx.fillText(new Date().toISOString(), 10, 35);
      
      if (privacyMode) {
        ctx.fillStyle = '#10b981';
        ctx.fillText("PRIVACY FILTER: ACTIVE", 10, canvas.height - 10);
      } else {
        ctx.fillStyle = '#ef4444';
        ctx.fillText("PRIVACY FILTER: DISABLED (AUDITING)", 10, canvas.height - 10);
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying, privacyMode, camera]);

  return (
    <div className="relative w-full h-full bg-black rounded overflow-hidden border border-slate-700">
      <canvas 
        ref={canvasRef} 
        width={640} 
        height={360} 
        className="w-full h-full object-contain"
      />
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <p className="text-white font-mono">PAUSED</p>
        </div>
      )}
    </div>
  );
};

export default SyntheticFeed;
