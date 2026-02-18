const TMDB_BASE = 'https://api.themoviedb.org/3';
const TMDB_IMG = 'https://image.tmdb.org/t/p';

// TMDB API Key - 通过环境变量配置
// 免费注册: https://www.themoviedb.org/settings/api
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || '';

// Demo mode: 当没有 TMDB key 时使用模拟数据
const DEMO_MODE = !API_KEY;

const DEMO_MOVIES = [
    {
        id: 27205,
        title: 'Inception',
        release_date: '2010-07-16',
        overview: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        poster_path: null,
        vote_average: 8.4,
    },
    {
        id: 155,
        title: 'The Dark Knight',
        release_date: '2008-07-18',
        overview: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
        poster_path: null,
        vote_average: 9.0,
    },
    {
        id: 550,
        title: 'Fight Club',
        release_date: '1999-10-15',
        overview: 'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.',
        poster_path: null,
        vote_average: 8.4,
    },
    {
        id: 680,
        title: 'Pulp Fiction',
        release_date: '1994-09-10',
        overview: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
        poster_path: null,
        vote_average: 8.5,
    },
    {
        id: 238,
        title: 'The Godfather',
        release_date: '1972-03-14',
        overview: 'The aging patriarch of an organized crime dynasty in postwar New York City transfers control of his clandestine empire to his reluctant youngest son.',
        poster_path: null,
        vote_average: 8.7,
    },
];

const DEMO_CAST = {
    27205: { name: 'Leonardo DiCaprio', character: 'Cobb', profile_path: null },
    155: { name: 'Christian Bale', character: 'Bruce Wayne / Batman', profile_path: null },
    550: { name: 'Brad Pitt', character: 'Tyler Durden', profile_path: null },
    680: { name: 'John Travolta', character: 'Vincent Vega', profile_path: null },
    238: { name: 'Marlon Brando', character: 'Don Vito Corleone', profile_path: null },
};

export async function searchMovies(query) {
    if (DEMO_MODE) {
        const q = query.toLowerCase();
        return DEMO_MOVIES.filter(m =>
            m.title.toLowerCase().includes(q)
        );
    }

    const params = new URLSearchParams({
        api_key: API_KEY,
        query,
        language: 'zh-CN',
        include_adult: 'false',
    });

    const res = await fetch(`${TMDB_BASE}/search/movie?${params}`);
    if (!res.ok) throw new Error('TMDB search failed');
    const data = await res.json();
    return data.results?.slice(0, 8) || [];
}

export async function getMovieCast(movieId) {
    if (DEMO_MODE) {
        const cast = DEMO_CAST[movieId];
        return cast ? [cast] : [{ name: 'Unknown Actor', character: 'Main Character', profile_path: null }];
    }

    const params = new URLSearchParams({ api_key: API_KEY });
    const res = await fetch(`${TMDB_BASE}/movie/${movieId}/credits?${params}`);
    if (!res.ok) throw new Error('TMDB credits failed');
    const data = await res.json();
    // 返回前3个演员
    return (data.cast || []).slice(0, 3).map(c => ({
        name: c.name,
        character: c.character,
        profile_path: c.profile_path,
    }));
}

export function getPosterUrl(posterPath, size = 'w342') {
    if (!posterPath) return null;
    return `${TMDB_IMG}/${size}${posterPath}`;
}

export function getProfileUrl(profilePath, size = 'w185') {
    if (!profilePath) return null;
    return `${TMDB_IMG}/${size}${profilePath}`;
}
