'use client'
import { useEffect } from 'react'
import { useSelector } from 'react-redux';

export default function MobileError() {
  useEffect(() => {
    const { lang } = useSelector((state) => state.master);
    // Only run on mobile
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    if (!isMobile) return

    const handleError = (event) => {
      event.preventDefault()
      
      const errorMsg = event.message || 'Unknown error'
      const lineNum = event.lineno || 'Unknown line'
      const source = event.filename || 'Unknown line'
      alert(`🚨 App Error\n\nError: ${errorMsg}\nLine: ${lineNum}\n\n FileName: ${source}\n\n Language: ${lang}\n\nPlease reload the page or try another browser.`)
      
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