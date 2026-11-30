import { useState } from 'react'
import { Camera, Check, Mic, ShieldCheck, Sparkles } from 'lucide-react'
import { CAPTURED_SAMPLE_PROPERTY } from '../../data/sampleData'

export function CaptureView({ alreadyCaptured, onCaptureComplete }) {
  const [captureStage, setCaptureStage] = useState('idle') // 'idle' | 'listening' | 'snapping' | 'done'

  function handleSimulateCapture() {
    if (alreadyCaptured) {
      onCaptureComplete()
      return
    }
    if (captureStage !== 'idle') return
    setCaptureStage('listening')
    setTimeout(() => {
      setCaptureStage('snapping')
    }, 650)
    setTimeout(() => {
      setCaptureStage('done')
      onCaptureComplete()
    }, 1550)
  }

  return (
    <div className="space-y-3">
      {/* Simulated Viewfinder (No real camera, no live video) */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-4 text-white">
        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-3">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
            <Camera className="h-3.5 w-3.5 text-teal-400" />
            Simulated Echo Snapshot
          </span>
          <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
            No real camera
          </span>
        </div>

        {/* Snapshot Frame */}
        <div className="relative h-44 rounded-xl border border-slate-700 bg-slate-950/80 flex flex-col items-center justify-center overflow-hidden">
          {/* Corner Brackets */}
          <span className="absolute top-2.5 left-2.5 h-3 w-3 border-t-2 border-l-2 border-teal-400/80" />
          <span className="absolute top-2.5 right-2.5 h-3 w-3 border-t-2 border-r-2 border-teal-400/80" />
          <span className="absolute bottom-2.5 left-2.5 h-3 w-3 border-b-2 border-l-2 border-teal-400/80" />
          <span className="absolute bottom-2.5 right-2.5 h-3 w-3 border-b-2 border-r-2 border-teal-400/80" />

          {/* Flash Overlay */}
          {captureStage === 'snapping' && (
            <div className="absolute inset-0 bg-white/85 animate-pulse z-10" />
          )}

          {captureStage === 'idle' && (
            <div className="text-center px-4">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-teal-500/20 text-teal-300">
                <Mic className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold text-white">
                &ldquo;Hey Echo, add this property to my portfolio.&rdquo;
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Takes one individual snapshot + voice note (no live video).
              </p>
            </div>
          )}

          {captureStage === 'listening' && (
            <div className="text-center px-4">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/25 text-amber-300 animate-pulse">
                <Mic className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold text-amber-200">
                Listening for property details...
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                &ldquo;Sunview Enclave, 3 BHK, ₹84 lakh, covered parking...&rdquo;
              </p>
            </div>
          )}

          {captureStage === 'snapping' && (
            <div className="text-center px-4 z-20">
              <p className="text-xs font-bold text-slate-900">Capturing single snapshot...</p>
            </div>
          )}

          {captureStage === 'done' && (
            <div className="text-center px-4">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/25 text-emerald-300">
                <Check className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold text-emerald-200">
                Added {CAPTURED_SAMPLE_PROPERTY.shortName} to Portfolio
              </p>
            </div>
          )}
        </div>

        {/* Trigger Button */}
        <button
          type="button"
          onClick={handleSimulateCapture}
          disabled={captureStage !== 'idle'}
          className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-teal-500 disabled:opacity-60 transition-colors"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {alreadyCaptured
            ? 'Open Captured Sample Property'
            : captureStage === 'idle'
            ? 'Simulate: "Hey Echo, add this property..."'
            : 'Simulating capture...'}
        </button>
      </div>

      {/* Permission & Hardware Note */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 text-[11px] text-slate-600 space-y-1.5">
        <div className="flex items-center gap-1.5 font-semibold text-slate-800">
          <ShieldCheck className="h-3.5 w-3.5 text-teal-700" />
          <span>Site-visit etiquette &amp; Echo limits</span>
        </div>
        <p>
          Photos inside a property always require the owner&rsquo;s or seller&rsquo;s permission.
        </p>
        <p className="text-slate-500">
          Dash Echo captures individual snapshots only (no continuous video) and sends structured records to your phone.
        </p>
      </div>
    </div>
  )
}
