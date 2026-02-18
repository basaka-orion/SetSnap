import { useState } from 'react'

export default function GenerateSection({
    hasPhoto,
    hasMovie,
    hasApiKey,
    canGenerate,
    isGenerating,
    error,
    onGenerate,
    onApiKeySubmit,
    apiKey,
}) {
    const [keyInput, setKeyInput] = useState('')

    return (
        <div className="generate-section">
            <div className="step-header" style={{ justifyContent: 'center', marginBottom: '40px' }}>
                <div className="step-number">3</div>
                <div>
                    <h2 className="step-title">生成你的片场合照</h2>
                    <p className="step-desc">AI 将根据你的照片和选择的电影为你生成一张独特的片场探班照</p>
                </div>
            </div>

            {/* Checklist */}
            <div className="generate-checklist">
                <div className={`checklist-item ${hasPhoto ? 'ready' : ''}`}>
                    {hasPhoto ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                        </svg>
                    )}
                    照片已上传
                </div>
                <div className={`checklist-item ${hasMovie ? 'ready' : ''}`}>
                    {hasMovie ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                        </svg>
                    )}
                    电影已选择
                </div>
                <div className={`checklist-item ${hasApiKey ? 'ready' : ''}`}>
                    {hasApiKey ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                        </svg>
                    )}
                    API Key 已配置
                </div>
            </div>

            {/* API Key Input - 如果没有配置 */}
            {!hasApiKey && (
                <div style={{ maxWidth: '480px', margin: '0 auto 32px' }}>
                    <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '12px' }}>
                        请输入你的 Google AI (Gemini) API Key
                    </p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <input
                            type="password"
                            className="search-input"
                            style={{ paddingLeft: '16px' }}
                            placeholder="AIzaSy..."
                            value={keyInput}
                            onChange={(e) => setKeyInput(e.target.value)}
                        />
                        <button
                            className="generate-btn"
                            style={{ padding: '12px 24px', fontSize: '14px' }}
                            onClick={() => {
                                if (keyInput.trim()) {
                                    onApiKeySubmit(keyInput.trim())
                                    setKeyInput('')
                                }
                            }}
                            disabled={!keyInput.trim()}
                        >
                            确认
                        </button>
                    </div>
                </div>
            )}

            {/* Error */}
            {error && (
                <p style={{
                    color: 'var(--color-error)',
                    fontSize: '14px',
                    marginBottom: '24px',
                    padding: '12px 20px',
                    background: 'rgba(239, 68, 68, 0.1)',
                    borderRadius: 'var(--radius-md)',
                    display: 'inline-block',
                }}>
                    {error}
                </p>
            )}

            {/* Generate Button */}
            <div>
                <button
                    className={`generate-btn ${isGenerating ? 'loading' : ''}`}
                    onClick={onGenerate}
                    disabled={!canGenerate || isGenerating}
                >
                    {isGenerating ? (
                        <>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite' }}>
                                <line x1="12" y1="2" x2="12" y2="6" />
                                <line x1="12" y1="18" x2="12" y2="22" />
                                <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
                                <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
                                <line x1="2" y1="12" x2="6" y2="12" />
                                <line x1="18" y1="12" x2="22" y2="12" />
                                <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
                                <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
                            </svg>
                            生成中...
                        </>
                    ) : (
                        <>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                            </svg>
                            生成片场合照
                        </>
                    )}
                </button>
            </div>
        </div>
    )
}
