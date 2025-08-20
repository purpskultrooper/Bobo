import React, { useRef, useEffect, useState } from 'react'
import Tesseract from 'tesseract.js'
import QrScanner from 'qr-scanner'

interface CameraScannerProps {
  onTextScanned: (text: string) => void
  onQRScanned: (data: string) => void
  onError: (error: string) => void
}

export const CameraScanner: React.FC<CameraScannerProps> = ({
  onTextScanned,
  onQRScanned,
  onError
}) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [isScanning, setIsScanning] = useState(false)
  const [scanMode, setScanMode] = useState<'photo' | 'qr'>('photo')
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [qrScanner, setQrScanner] = useState<QrScanner | null>(null)
  
  // Start camera
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' } // Back camera
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
        setStream(mediaStream)
        
        // Initialize QR scanner if in QR mode
        if (scanMode === 'qr') {
          const scanner = new QrScanner(
            videoRef.current,
            (result) => {
              onQRScanned(result.data)
              stopCamera()
            },
            {
              onDecodeError: () => {}, // Ignore decode errors
              highlightScanRegion: true,
              highlightCodeOutline: true,
            }
          )
          setQrScanner(scanner)
          await scanner.start()
        }
      }
    } catch (error) {
      onError('Camera access denied or not available')
    }
  }
  
  // Stop camera
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
    if (qrScanner) {
      qrScanner.destroy()
      setQrScanner(null)
    }
  }
  
  // Capture photo for OCR
  const capturePhoto = async () => {
    if (!videoRef.current || !canvasRef.current) return
    
    setIsScanning(true)
    const canvas = canvasRef.current
    const video = videoRef.current
    
    // Set canvas size to video size
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    
    // Draw video frame to canvas
    const ctx = canvas.getContext('2d')
    ctx?.drawImage(video, 0, 0)
    
    // Convert canvas to blob for Tesseract
    canvas.toBlob(async (blob) => {
      if (!blob) {
        onError('Failed to capture image')
        setIsScanning(false)
        return
      }
      
      try {
        // Use Tesseract for OCR
        const result = await Tesseract.recognize(blob, 'eng', {
          logger: (m) => {
            if (m.status === 'recognizing text') {
              console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`)
            }
          }
        })
        
        const text = result.data.text.trim()
        if (text) {
          onTextScanned(text)
          stopCamera()
        } else {
          onError('No text detected in image')
        }
      } catch (error) {
        onError('Failed to process image')
      } finally {
        setIsScanning(false)
      }
    }, 'image/png')
  }
  
  // Handle file upload
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    
    setIsScanning(true)
    
    if (scanMode === 'photo') {
      // OCR for uploaded image
      try {
        const result = await Tesseract.recognize(file, 'eng', {
          logger: (m) => {
            if (m.status === 'recognizing text') {
              console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`)
            }
          }
        })
        
        const text = result.data.text.trim()
        if (text) {
          onTextScanned(text)
        } else {
          onError('No text detected in image')
        }
      } catch (error) {
        onError('Failed to process image')
      }
    } else {
      // QR code scanning for uploaded image
      try {
        const result = await QrScanner.scanImage(file)
        onQRScanned(result)
      } catch (error) {
        onError('No QR code found in image')
      }
    }
    
    setIsScanning(false)
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])
  
  return (
    <div className="camera-scanner">
      <div className="scanner-controls">
        <div className="scan-mode-toggle">
          <button
            className={scanMode === 'photo' ? 'active' : ''}
            onClick={() => setScanMode('photo')}
            disabled={isScanning}
          >
             Photo OCR
          </button>
          <button
            className={scanMode === 'qr' ? 'active' : ''}
            onClick={() => setScanMode('qr')}
            disabled={isScanning}
          >
             QR Code
          </button>
        </div>
        
        <div className="scanner-actions">
          {!stream ? (
            <>
              <button onClick={startCamera} disabled={isScanning}>
                 Start Camera
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()} 
                disabled={isScanning}
              >
                 Upload Image
              </button>
            </>
          ) : (
            <>
              {scanMode === 'photo' && (
                <button onClick={capturePhoto} disabled={isScanning}>
                  {isScanning ? 'Processing...' : ' Capture & Scan'}
                </button>
              )}
              <button onClick={stopCamera} disabled={isScanning}>
                 Stop Camera
              </button>
            </>
          )}
        </div>
      </div>
      
      <div className="scanner-preview">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          style={{
            width: '100%',
            maxWidth: '400px',
            height: 'auto',
            borderRadius: '8px',
            display: stream ? 'block' : 'none'
          }}
        />
        <canvas
          ref={canvasRef}
          style={{ display: 'none' }}
        />
        
        {!stream && (
          <div className="scanner-placeholder">
            <p>
              {scanMode === 'photo' 
                ? ' Scan menu text from photos' 
                : ' Scan QR codes for instant menu access'}
            </p>
          </div>
        )}
      </div>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        style={{ display: 'none' }}
      />
      
      {isScanning && (
        <div className="scanning-overlay">
          <div className="scanning-spinner">
            <div className="spinner"></div>
            <p>
              {scanMode === 'photo' 
                ? 'Reading text from image...' 
                : 'Scanning QR code...'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}