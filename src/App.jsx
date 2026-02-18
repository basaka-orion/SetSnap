import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PhotoUpload from './components/PhotoUpload'
import MovieSearch from './components/MovieSearch'
import GenerateSection from './components/GenerateSection'
import ResultDisplay from './components/ResultDisplay'
import LoadingOverlay from './components/LoadingOverlay'
import Footer from './components/Footer'
import { generateSetPhoto, hasValidKey, setApiKey } from './api/nanoBanana'

function App() {
    const [userPhoto, setUserPhoto] = useState(null) // { base64, mimeType, preview }
    const [selectedMovie, setSelectedMovie] = useState(null) // { id, title, year, overview, posterUrl, actor }
    const [generatedImage, setGeneratedImage] = useState(null) // { base64, mimeType }
    const [isGenerating, setIsGenerating] = useState(false)
    const [error, setError] = useState(null)
    const [apiKey, setApiKeyState] = useState('')

    const handlePhotoSelect = useCallback((photoData) => {
        setUserPhoto(photoData)
        setGeneratedImage(null)
        setError(null)
    }, [])

    const handleMovieSelect = useCallback((movie) => {
        setSelectedMovie(movie)
        setGeneratedImage(null)
        setError(null)
    }, [])

    const handleGenerate = useCallback(async () => {
        if (!userPhoto || !selectedMovie) return

        setIsGenerating(true)
        setError(null)
        setGeneratedImage(null)

        try {
            const result = await generateSetPhoto(
                userPhoto.base64,
                userPhoto.mimeType,
                { title: selectedMovie.title, year: selectedMovie.year },
                { name: selectedMovie.actor?.name || 'the lead actor', character: selectedMovie.actor?.character || 'the main character' }
            )
            setGeneratedImage(result)
        } catch (err) {
            console.error('Generation failed:', err)
            setError(err.message || '生成失败，请重试')
        } finally {
            setIsGenerating(false)
        }
    }, [userPhoto, selectedMovie])

    const handleApiKeySubmit = useCallback((key) => {
        setApiKey(key)
        setApiKeyState(key)
    }, [])

    const handleScrollToCreate = useCallback(() => {
        document.getElementById('create-section')?.scrollIntoView({ behavior: 'smooth' })
    }, [])

    const canGenerate = userPhoto && selectedMovie && (hasValidKey() || apiKey)

    return (
        <div className="app bg-grid">
            <div className="bg-gradient-radial" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }} />

            <Navbar />

            <main style={{ position: 'relative', zIndex: 1 }}>
                <Hero onStart={handleScrollToCreate} />

                <div id="create-section" className="container">
                    {/* Step 1: Upload Photo */}
                    <section className="step-section animate-in">
                        <div className="step-header">
                            <div className="step-number">1</div>
                            <div>
                                <h2 className="step-title">上传你的照片</h2>
                                <p className="step-desc">选一张你最喜欢的照片，我们会保留你的面部特征</p>
                            </div>
                        </div>
                        <PhotoUpload onPhotoSelect={handlePhotoSelect} photo={userPhoto} />
                    </section>

                    {/* Step 2: Select Movie */}
                    <section className="step-section animate-in animate-in-delay-1">
                        <div className="step-header">
                            <div className="step-number">2</div>
                            <div>
                                <h2 className="step-title">选择你的电影</h2>
                                <p className="step-desc">搜索任何电影，我们会找到主角信息</p>
                            </div>
                        </div>
                        <MovieSearch onMovieSelect={handleMovieSelect} selectedMovie={selectedMovie} />
                    </section>

                    {/* Step 3: Generate */}
                    <section className="step-section animate-in animate-in-delay-2">
                        <GenerateSection
                            hasPhoto={!!userPhoto}
                            hasMovie={!!selectedMovie}
                            hasApiKey={hasValidKey() || !!apiKey}
                            canGenerate={canGenerate}
                            isGenerating={isGenerating}
                            error={error}
                            onGenerate={handleGenerate}
                            onApiKeySubmit={handleApiKeySubmit}
                            apiKey={apiKey}
                        />
                    </section>

                    {/* Result */}
                    {generatedImage && (
                        <ResultDisplay
                            imageBase64={generatedImage.imageBase64}
                            mimeType={generatedImage.mimeType}
                            movieTitle={selectedMovie?.title}
                            actorName={selectedMovie?.actor?.name}
                            onRegenerate={handleGenerate}
                        />
                    )}
                </div>
            </main>

            <Footer />

            {isGenerating && <LoadingOverlay movieTitle={selectedMovie?.title} />}
        </div>
    )
}

export default App
