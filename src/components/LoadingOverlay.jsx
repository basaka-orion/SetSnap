import { useState, useEffect } from 'react'

const LOADING_MESSAGES = [
    '正在连接电影片场...',
    '正在准备摄影机...',
    '正在调整灯光...',
    '正在邀请主角入场...',
    '正在寻找最佳合影角度...',
    'AI 正在为你生成合照...',
    '即将完成，请稍候...',
]

export default function LoadingOverlay({ movieTitle }) {
    const [messageIdx, setMessageIdx] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setMessageIdx(prev => (prev + 1) % LOADING_MESSAGES.length)
        }, 3000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className="loading-overlay">
            <div className="loading-spinner" />
            <div className="loading-text">{LOADING_MESSAGES[messageIdx]}</div>
            {movieTitle && (
                <div className="loading-subtext">
                    《{movieTitle}》片场探班中...
                </div>
            )}
        </div>
    )
}
