import React from 'react'

const MovieCard = ({movie:
   {title, vote_average, poster_path, release_date, original_language} 
}) => {
  const getLanguageName = (code) => {
    const languageMap = {
      'en': 'Анг',
      'ru': 'Рус',
      'fr': 'Фр',
      'de': 'Нем',
      'es': 'Исп',
      'it': 'Ит',
      'pt': 'Пор',
      'ja': 'Яп',
      'ko': 'Кор',
      'zh': 'Кит',
      'hi': 'Хинди',
      'ar': 'Араб',
      'tr': 'Тур',
      'nl': 'Нид',
      'sv': 'Швед',
      'da': 'Дат',
      'no': 'Норв',
      'fi': 'Фин',
      'pl': 'Польск',
      'cs': 'Чеш',
      'sk': 'Словак',
      'hu': 'Венг',
      'ro': 'Румын',
      'bg': 'Болг',
      'hr': 'Хорв',
      'sr': 'Серб',
      'el': 'Греч',
      'he': 'Ивр',
      'th': 'Тай',
      'vi': 'Вьет',
      'id': 'Индон',
      'ms': 'Малай',
      'tl': 'Тагал',
      'sw': 'Суах',
      'am': 'Амхар',
      'fa': 'Перс',
      'ur': 'Урду',
      'bn': 'Бенг',
      'ta': 'Тамил',
      'te': 'Телугу',
      'ml': 'Малаялам',
      'kn': 'Каннада',
      'gu': 'Гуджарати',
      'pa': 'Панджаби',
      'or': 'Ория',
      'as': 'Ассам',
      'ne': 'Непал',
      'si': 'Сингал',
      'my': 'Бирм',
      'km': 'Кхмер',
      'lo': 'Лаос',
      'ka': 'Груз',
      'hy': 'Арм',
      'az': 'Азерб',
      'kk': 'Казах',
      'ky': 'Кирг',
      'uz': 'Узбек',
      'tk': 'Туркм',
      'mn': 'Монг',
      'bo': 'Тибет',
      'dz': 'Дзонг',
      'is': 'Исл',
      'fo': 'Фарер',
      'ga': 'Ирл',
      'gd': 'Шотл',
      'cy': 'Валл',
      'br': 'Брет',
      'eu': 'Баск',
      'ca': 'Катал',
      'gl': 'Галис',
      'mt': 'Мальт',
      'sq': 'Алб',
      'mk': 'Макед',
      'bs': 'Босн',
      'me': 'Черног',
      'lv': 'Латыш',
      'lt': 'Литов',
      'et': 'Эстон',
      'sl': 'Словен',
      'et': 'Эстон'
    }
    return languageMap[code] || code
  }

  return (
    <div className='movie-card'>
      <img 
        src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` 
        : 'no-movie.png'}
        alt={title}
      />

      <div className='mt-4'>
        <h3>{title}</h3>

        <div className='content'>
          <div className='rating'>
З            <img src="star.svg" alt='рейтинг'/>
            <p>{vote_average ? vote_average.toFixed(1) : 'N/A'}</p>
          </div>

          <span>•</span>
          <p className='lang'>{getLanguageName(original_language)}</p>
          <span>•</span>
          <p className='year'>{release_date ? release_date.split('-')[0] : 'N/A'}</p>
        </div>
      </div>
    </div>
  )
}

export default MovieCard
