import { useCallback } from 'react'

export default function ResultDisplay({ imageBase64, mimeType, movieTitle, actorName, onRegenerate }) {
    const imageUrl = `data:${mimeType || 'image/png'};base64,${imageBase64}`

    const handleDownload = useCallback(() => {
        const link = document.createElement('a')
        link.href = imageUrl
        link.download = `setsnap_${movieTitle || 'photo'}_${Date.now()}.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }, [imageUrl, movieTitle])

    return (
        <section className="result-section">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', marginBottom: '8px' }}>
                你的片场合照
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginBottom: '32px' }}>
                {movieTitle && actorName
                    ? `你和 ${actorName} 在《${movieTitle}》片场的合照`
                    : '你的电影片场探班照'}
            </p>

            <div className="result-card glass">
                <div className="result-image-wrapper">
                    <img src={imageUrl} alt="生成的片场合照" className="result-image" />
                </div>
                <div className="result-actions">
                    <button className="result-btn result-btn-primary" onClick={handleDownload}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        下载照片
                    </button>
                    <button className="result-btn result-btn-secondary" onClick={onRegenerate}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="23 4 23 10 17 10" />
                            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                        </svg>
                        重新生成
                    </button>
                </div>
            </div>
        </section>
    )
}
