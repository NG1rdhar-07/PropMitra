import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PhonePrototype } from '../components/PhonePrototype'

export function DemoPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] px-4 py-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between gap-3 mb-5">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-teal-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to PropMitra
          </Link>
          <span className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-medium text-white">
            Interactive Demo (/demo)
          </span>
        </div>

        <PhonePrototype />
      </div>
    </div>
  )
}
