import { useState } from 'react'
import { ArrowLeft, Camera, Check, Mic, ShieldCheck } from 'lucide-react'
import { CAPTURED_SAMPLE_PROPERTY } from '../../data/sampleData'

export function CaptureView({ alreadyCaptured, onCaptureComplete, onCancel }) {
  const [captureStage, setCaptureStage] = useState('idle') // 'idle' | 'listening' | 'snapping' | 'done'

  function handleSimulateCapture() {
    if (alreadyCaptured) {
      onCaptureComplete()
      return
    }
    if (captureStage !== 'idle') return
    setCaptureStage('listening')
    setTimeout(() => setCaptureStage('snapping'), 700)
    setTimeout(() => {
      setCaptureStage('done')
      onCaptureComplete()
    }, 1500)
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onCancel}
        className="inline-flex min-h-12 items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </button>

      <div className="rounded-[24px] bg-neutral-950 p-5 text-white space-y-4">
        <div className="flex items-center justify-between text-sm text-neutral-300">
          <span className="inline-flex items-center gap-2 font-semibold text-white">
            <Camera className="h-4 w-4 text-teal-400" />
            Simulated Echo snapshot
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-sm">No real camera</span>
        </div>

        <div className="relative h-48 rounded-2xl border border-neutral-700 bg-neutral-900 flex flex-col items-center justify-center px-4 text-center overflow-hidden">
          {captureStage === 'snapping' && (
            <div className="absolute inset-0 bg-white/85 animate-pulse z-10" />
          )}

          {captureStage === 'idle' && (
            <>
              <Mic className="h-8 w-8 text-amber-400 mb-3" />
              <p className="text-base font-bold text-white">
                &ldquo;Hey Echo, add this property to my portfolio.&rdquo;
              </p>
              <p className="mt-1 text-sm text-neutral-400">
                Single photo snapshot + spoken details (no live video).
              </p>
            </>
          )}

          {captureStage === 'listening' && (
            <>
              <div className="flex items-center gap-1 h-8 mb-3">
                {[0, 1, 2, 3, 4].map((bar) => (
                  <span
                    key={bar}
                    className="echo-bar w-1.5 h-7 rounded-full bg-amber-400"
                    style={{ animationDelay: `${bar * 110}ms` }}
                  />
                ))}
              </div>
              <p className="text-base font-semibold text-amber-200">
                Listening (simulated)...
              </p>
            </>
          )}

          {captureStage === 'snapping' && (
            <p className="text-base font-bold text-neutral-950 z-20">Capturing snapshot...</p>
          )}

          {captureStage === 'done' && (
            <>
              <Check className="h-8 w-8 text-teal-400 mb-2" />
              <p className="text-base font-bold text-teal-200">
                Added {CAPTURED_SAMPLE_PROPERTY.shortName}
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleSimulateCapture}
          disabled={captureStage !== 'idle'}
          className="flex min-h-12 w-full items-center justify-center rounded-full bg-white px-5 text-base font-semibold text-neutral-950 hover:bg-neutral-100 disabled:opacity-60 transition-colors"
        >
          {alreadyCaptured
            ? 'Open captured sample property'
            : captureStage === 'idle'
            ? 'Simulate snapshot capture'
            : 'Simulating capture...'}
        </button>
      </div>

      <div className="rounded-[24px] bg-[#F5F5F7] p-4 flex items-start gap-3 text-sm text-neutral-700">
        <ShieldCheck className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
        <span>Indoor photos always require the owner&rsquo;s or seller&rsquo;s permission.</span>
      </div>
    </div>
  )
}
