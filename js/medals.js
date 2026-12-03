/* ЕДИНСТВЕННЫЙ ФАЙЛ ДЛЯ РЕДАКТИРОВАНИЯ ПОЗДРАВЛЕНИЙ.
   id — постоянный уникальный идентификатор (латиница/цифры/дефис).
   message — настоящее поздравление; абзацы разделяйте \n\n.
   author — имя сотрудника. photo — относительный путь или пустая строка.
   image — относительный путь к медали. material — подпись экспоната.
   При готовности замените демонстрационные записи реальными.
   Не меняйте id существующей записи, если хотите сохранить её прогресс. */
window.GIFT_CONFIG = {
  demoMode: true, // перед публикацией подарка установите false
  collectionId: 'birthday-medals-v1', // измените для новой независимой коллекции
  year: 2026
};
window.MEDALS = [
  { id: 'inspiration', title: 'За умение вдохновлять', material: 'Золото · бордовая лента', image: './assets/medals/inspiration.svg', author: '', message: '', photo: '' },
  { id: 'energy', title: 'За энергию, которой хочется заряжаться', material: 'Серебро · зелёная лента', image: './assets/medals/energy.svg', author: '', message: '', photo: '' },
  { id: 'belief', title: 'За веру в людей', material: 'Бронза · синяя лента', image: './assets/medals/belief.svg', author: '', message: '', photo: '' },
  { id: 'courage', title: 'За смелость быть собой', material: 'Золото · сливовая лента', image: './assets/medals/courage.svg', author: '', message: '', photo: '' },
  { id: 'humor', title: 'За чувство юмора', material: 'Серебро · охристая лента', image: './assets/medals/humor.svg', author: '', message: '', photo: '' },
  { id: 'character', title: 'За характер', material: 'Бронза · графитовая лента', image: './assets/medals/character.svg', author: '', message: '', photo: '' },
  { id: 'forward', title: 'За движение вперёд', material: 'Золото · изумрудная лента', image: './assets/medals/forward.svg', author: '', message: '', photo: '' },
  { id: 'unity', title: 'За умение объединять', material: 'Серебро · бордовая лента', image: './assets/medals/unity.svg', author: '', message: '', photo: '' },
  { id: 'support', title: 'За поддержку в нужный момент', material: 'Бронза · терракотовая лента', image: './assets/medals/support.svg', author: '', message: '', photo: '' },
  { id: 'unseen', title: 'За победы, которых никто не видит', material: 'Золото · тёмно-синяя лента', image: './assets/medals/unseen.svg', author: '', message: '', photo: '' }
];
