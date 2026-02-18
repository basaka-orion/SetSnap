import { useState, useRef, useCallback } from 'react'

export default function PhotoUpload({ onPhotoSelect, photo }) {
    const [isDragOver, setIsDragOver] = useState(false)
    const inputRef = useRef(null)

    const processFile = useCallback((file) => {
        if (!file) return

        // 验证文件类型
        const validTypes = ['image/jpeg', 'image/png', 'image/webp']
        if (!validTypes.includes(file.type)) {
            alert('请上传 JPG、PNG 或 WebP 格式的图片')
            return
        }

        // 验证文件大小 (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
            alert('图片大小不能超过 10MB')
            return
        }

        const reader = new FileReader()
        reader.onload = (e) => {
            const dataUrl = e.target.result
            const base64 = dataUrl.split(',')[1]
            onPhotoSelect({
                base64,
                mimeType: file.type,
                preview: dataUrl,
                name: file.name,
            })
        }
        reader.readAsDataURL(file)
    }, [onPhotoSelect])

    const handleDrop = useCallback((e) => {
        e.preventDefault()
        setIsDragOver(false)
        const file = e.dataTransfer.files[0]
        processFile(file)
    }, [processFile])

    const handleDragOver = useCallback((e) => {
        e.preventDefault()
        setIsDragOver(true)
    }, [])

    const handleDragLeave = useCallback(() => {
        setIsDragOver(false)
    }, [])

    const handleClick = useCallback(() => {
        inputRef.current?.click()
    }, [])

    const handleFileChange = useCallback((e) => {
        processFile(e.target.files[0])
    }, [processFile])

    const handleRemove = useCallback((e) => {
        e.stopPropagation()
        onPhotoSelect(null)
        if (inputRef.current) inputRef.current.value = ''
    }, [onPhotoSelect])

    if (photo) {
        return (
            <div className={`upload-zone has-image glass`} onClick={handleClick}>
                <div className="upload-preview-container">
                    <img src={photo.preview} alt="你的照片" className="upload-preview" />
                    <button className="upload-remove" onClick={handleRemove} aria-label="移除照片">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>
                <input
                    ref={inputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileChange}
                    className="upload-input"
                />
            </div>
        )
    }

    return (
        <div
            className={`upload-zone ${isDragOver ? 'drag-over' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={handleClick}
            role="button"
            tabIndex={0}
            aria-label="上传照片"
        >
            <div className="upload-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
            </div>
            <p className="upload-text">拖拽或点击上传你的照片</p>
            <p className="upload-hint">支持 JPG、PNG、WebP，最大 10MB</p>
            <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="upload-input"
            />
        </div>
    )
}
