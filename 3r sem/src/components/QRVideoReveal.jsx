import { useMemo, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'

function getPublicVideoUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : ''
  } catch {
    return ''
  }
}

export default function QRVideoReveal({ videoUrl, qrImage, unlocked }) {
  const [qrImageFailed, setQrImageFailed] = useState(false)
  const destination = useMemo(() => getPublicVideoUrl(videoUrl), [videoUrl])
  const showUploadedQr = unlocked && qrImage && !destination && !qrImageFailed
  return (
    <section className={`video-section ${unlocked ? 'is-visible' : ''}`} id="video-surprise" aria-labelledby="video-title" aria-hidden={!unlocked}>
      <div className="video-copy">
        <p className="eyebrow">ONE MORE THING</p>
        <h2 id="video-title">A little something to keep.</h2>
        <p>{destination ? 'Scan the code or open the video here.' : qrImage ? 'Scan the QR code you provided to open its saved link.' : 'A QR code appears here once you add a public HTTPS video link.'}</p>
        {unlocked && destination && <a className="button button-primary" href={destination} target="_blank" rel="noreferrer">Watch your video <span aria-hidden="true">↗</span></a>}
      </div>
      <div className="qr-frame">
        {unlocked && destination
          ? <QRCodeSVG value={destination} size={184} bgColor="#fffaf2" fgColor="#4d1f2e" level="H" includeMargin />
          : showUploadedQr
            ? <img className="qr-image" src={qrImage} alt="Scan me QR code" onError={() => setQrImageFailed(true)} />
            : <div className="qr-placeholder" aria-label="QR code unavailable"><span aria-hidden="true">♡</span><p>{unlocked && qrImageFailed ? 'The uploaded QR image could not be loaded. Check its path in birthdayContent.js.' : unlocked ? 'Add a QR image or a public HTTPS video URL in birthdayContent.js.' : 'Your video surprise will appear here after the gift is opened.'}</p></div>}
        {unlocked && destination && <span className="qr-caption">A link made just for you</span>}
        {showUploadedQr && <span className="qr-caption">Scan me</span>}
      </div>
    </section>
  )
}
