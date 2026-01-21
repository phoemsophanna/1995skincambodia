'use client'

import { useEffect } from 'react'

export default function MobileError() {
  useEffect(() => {
    // Only run on mobile
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    if (!isMobile) return

    const handleError = (event) => {
      event.preventDefault()
      const language = localStorage.getItem("i18nextLng");
      const languageTwo = localStorage.getItem("LANG");
      const errorMsg = event.message || 'Unknown error'
      const lineNum = event.lineno || 'Unknown line'
      const source = event.filename || 'Unknown line'
      // alert(`🚨 App Error\n\nError: ${errorMsg}\nLine: ${lineNum}\n\n FileName: ${source}\n\n Language: ${languageTwo} | ${language}\n\nPlease reload the page or try another browser.`)
      window.location.reload();
      console.error('Mobile Error:', {
        message: event.message,
        line: event.lineno,
        source: event.filename,
        userAgent: navigator.userAgent,
        browser: 'Chrome on iPhone'
      })
    }

    window.addEventListener('error', handleError)
    
    return () => window.removeEventListener('error', handleError)
  }, [])

  return null
}