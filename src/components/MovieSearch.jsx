import { useState, useCallback, useEffect, useRef } from 'react'
import { searchMovies, getMovieCast, getPosterUrl, getProfileUrl } from '../api/tmdb'

export default function MovieSearch({ onMovieSelect, selectedMovie }) {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState([])
    const [isSearching, setIsSearching] = useState(false)
    const [showResults, setShowResults] = useState(false)
    const debounceRef = useRef(null)
    const wrapperRef = useRef(null)

    // 点击外部关闭下拉
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setShowResults(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleSearch = useCallback((value) => {
        setQuery(value)
        if (debounceRef.current) clearTimeout(debounceRef.current)

        if (value.trim().length < 2) {
            setResults([])
            setShowResults(false)
            return
        }

        debounceRef.current = setTimeout(async () => {
            setIsSearching(true)
            try {
                const movies = await searchMovies(value.trim())
                setResults(movies)
                setShowResults(true)
            } catch (err) {
                console.error('Search failed:', err)
            } finally {
                setIsSearching(false)
            }
        }, 400)
    }, [])

    const handleSelectMovie = useCallback(async (movie) => {
        setShowResults(false)
        setQuery('')

        // 获取主演信息
        let actor = null
        try {
            const cast = await getMovieCast(movie.id)
            if (cast.length > 0) {
                actor = cast[0]
            }
        } catch (err) {
            console.error('Failed to get cast:', err)
        }

        onMovieSelect({
            id: movie.id,
            title: movie.title,
            year: movie.release_date?.split('-')[0] || '',
            overview: movie.overview,
            posterUrl: getPosterUrl(movie.poster_path),
            actor: actor ? {
                name: actor.name,
                character: actor.character,
                photoUrl: getProfileUrl(actor.profile_path),
            } : null,
        })
    }, [onMovieSelect])

    const handleClear = useCallback(() => {
        onMovieSelect(null)
        setQuery('')
    }, [onMovieSelect])

    // 已选中电影时显示卡片
    if (selectedMovie) {
        return (
            <div>
                <div className="selected-movie glass">
                    {selectedMovie.posterUrl ? (
                        <img src={selectedMovie.posterUrl} alt={selectedMovie.title} className="selected-movie-poster" />
                    ) : (
                        <div className="selected-movie-poster" style={{
                            background: 'linear-gradient(135deg, var(--color-surface), var(--color-surface-light))',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'var(--color-text-dim)', fontSize: '14px', textAlign: 'center', padding: '12px'
                        }}>
                            {selectedMovie.title}
                        </div>
                    )}
                    <div className="selected-movie-info">
                        <h3 className="selected-movie-title">{selectedMovie.title}</h3>
                        <p className="selected-movie-meta">{selectedMovie.year}</p>
                        {selectedMovie.overview && (
                            <p className="selected-movie-overview">{selectedMovie.overview}</p>
                        )}
                        {selectedMovie.actor && (
                            <div className="selected-movie-actor">
                                {selectedMovie.actor.photoUrl ? (
                                    <img src={selectedMovie.actor.photoUrl} alt={selectedMovie.actor.name} className="selected-movie-actor-photo" />
                                ) : (
                                    <div className="selected-movie-actor-photo" style={{
                                        background: 'linear-gradient(135deg, var(--color-cta), var(--color-cta-hover))',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: 'var(--color-bg)', fontSize: '16px', fontWeight: 700
                                    }}>
                                        {selectedMovie.actor.name?.[0] || '?'}
                                    </div>
                                )}
                                <div>
                                    <div className="selected-movie-actor-name">{selectedMovie.actor.name}</div>
                                    <div className="selected-movie-actor-role">饰 {selectedMovie.actor.character}</div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <button className="change-movie-btn" onClick={handleClear}>换一部电影</button>
            </div>
        )
    }

    return (
        <div className="search-wrapper" ref={wrapperRef}>
            <div className="search-input-container">
                <div className="search-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                </div>
                <input
                    type="text"
                    className="search-input"
                    placeholder="搜索电影名称... 例如: Inception, 盗梦空间"
                    value={query}
                    onChange={(e) => handleSearch(e.target.value)}
                    onFocus={() => results.length > 0 && setShowResults(true)}
                />
            </div>

            {showResults && (
                <div className="search-results glass">
                    {results.length === 0 && !isSearching && (
                        <div className="search-no-results">没有找到相关电影</div>
                    )}
                    {isSearching && (
                        <div className="search-no-results">搜索中...</div>
                    )}
                    {results.map(movie => (
                        <div
                            key={movie.id}
                            className="search-result-item"
                            onClick={() => handleSelectMovie(movie)}
                        >
                            {getPosterUrl(movie.poster_path, 'w92') ? (
                                <img
                                    src={getPosterUrl(movie.poster_path, 'w92')}
                                    alt={movie.title}
                                    className="search-result-poster"
                                />
                            ) : (
                                <div className="search-result-poster" style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'var(--color-text-dim)', fontSize: '10px', textAlign: 'center'
                                }}>
                                    🎬
                                </div>
                            )}
                            <div className="search-result-info">
                                <div className="search-result-title">{movie.title}</div>
                                <div className="search-result-meta">
                                    {movie.release_date?.split('-')[0] || '未知年份'}
                                    {movie.vote_average ? ` · ⭐ ${movie.vote_average.toFixed(1)}` : ''}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
