import { useCallback, useEffect, useRef, useState } from 'react'

export function useSpeechRecognition({ onResult, onUnsupportedOrDenied }) {
  const [listening, setListening] = useState(false)
  const [speechStatus, setSpeechStatus] = useState('')
  const recognitionRef = useRef(null)

  const isSupported =
    typeof window !== 'undefined' &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {
        // Ignore stop errors if already ended
      }
      recognitionRef.current = null
    }
    setListening(false)
  }, [])

  useEffect(() => {
    return () => stopListening()
  }, [stopListening])

  const startListening = useCallback(() => {
    if (listening) {
      stopListening()
      return
    }

    const SpeechRec =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition)

    if (!SpeechRec) {
      setSpeechStatus('Browser voice not supported here — using simulated prompt.')
      if (onUnsupportedOrDenied) onUnsupportedOrDenied()
      return
    }

    try {
      const recognition = new SpeechRec()
      recognition.lang = 'en-IN'
      recognition.interimResults = false
      recognition.maxAlternatives = 1
      recognition.continuous = false

      recognition.onstart = () => {
        setListening(true)
        setSpeechStatus('Listening... speak clearly')
      }

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim()
        setListening(false)
        recognitionRef.current = null
        if (transcript) {
          setSpeechStatus(`Heard: "${transcript}"`)
          onResult(transcript)
        } else {
          setSpeechStatus('Could not hear clearly — try again or type below.')
        }
      }

      recognition.onerror = (event) => {
        setListening(false)
        recognitionRef.current = null
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setSpeechStatus('Mic permission denied — using simulated mode or type below.')
          if (onUnsupportedOrDenied) onUnsupportedOrDenied()
        } else if (event.error === 'no-speech') {
          setSpeechStatus('No speech detected — tap mic again or pick below.')
        } else {
          setSpeechStatus('Voice capture unavailable — using simulated prompt.')
          if (onUnsupportedOrDenied) onUnsupportedOrDenied()
        }
      }

      recognition.onend = () => {
        setListening(false)
        recognitionRef.current = null
      }

      recognitionRef.current = recognition
      recognition.start()
    } catch {
      setListening(false)
      setSpeechStatus('Voice capture unavailable — using simulated prompt.')
      if (onUnsupportedOrDenied) onUnsupportedOrDenied()
    }
  }, [listening, onResult, onUnsupportedOrDenied, stopListening])

  return {
    isSupported,
    listening,
    speechStatus,
    startListening,
    stopListening,
  }
}
