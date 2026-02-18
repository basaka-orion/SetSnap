export default function Hero({ onStart }) {
    return (
        <section className="hero">
            <div className="hero-content">
                <div className="hero-badge glass animate-in">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="23 7 16 12 23 17 23 7" />
                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                    </svg>
                    Powered by Nano Banana AI
                </div>

                <h1 className="animate-in animate-in-delay-1">
                    走进电影<br />
                    与<span className="highlight">主角</span>合影
                </h1>

                <p className="hero-desc animate-in animate-in-delay-2">
                    上传你的照片，选择一部电影，AI 将生成一张你在片场和主角的探班合照。
                    真实的抓拍感，就像你真的去了现场。
                </p>

                <button className="hero-cta animate-in animate-in-delay-3" onClick={onStart}>
                    开始创作
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                    </svg>
                </button>
            </div>
        </section>
    )
}
