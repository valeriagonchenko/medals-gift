/* ЕДИНСТВЕННЫЙ ФАЙЛ ДЛЯ РЕДАКТИРОВАНИЯ ПОЗДРАВЛЕНИЙ.
   id — постоянный уникальный идентификатор (латиница/цифры/дефис).
   message — настоящее поздравление; абзацы разделяйте \n\n.
   author — имя сотрудника. photo — относительный путь или пустая строка.
   image — относительный путь к медали. material — подпись экспоната.
   При готовности замените демонстрационные записи реальными.
   Не меняйте id существующей записи, если хотите сохранить её прогресс. */
window.GIFT_CONFIG = {
  demoMode: false, // показываем только готовые поздравления
  collectionId: 'birthday-medals-v1', // измените для новой независимой коллекции
  year: 2026
};
window.MEDALS = [
  {
    id: "medal1",
    title: "За умение заряжать энергией!",
    material: "",
    image: "./assets/medals/medal1.png",
    author: "Юля Ящук",
    authorFrom: "Юли Ящук",
    message: "Ирина, вручаю Вам медаль, за талант зажигать идеями.\n\nВаша энергия, стратегическое мышление и умение видеть перспективу даже в сложных задачах по-настоящему вдохновляют команду.\n\nБлагодаря Вам мы не просто выполняем работу, а учимся мыслить масштабно и не бояться новых вызовов.\n\nСпасибо за ту мотивацию, которую Вы даете нам каждый день.\nСпасибо за вдохновение и поддержку!",
    photo: "",
    whiteBackground: true,
  },
{
    id: "medal2",
    title: "Королева километров",
    material: "",
    image: "./assets/medals/medal2.png",
    author: "Катя Панкевич",
    authorFrom: "Кати Панкевич",
    message: "Она про Вас: про ум, который всё просчитывает, про характер, который не сбавляет скорость, про красоту, которая не требует доказательств, и про лидерство, которое видно на любой дистанции.\nС Днём Рождения, Ирина ❤",
    photo: "",
    whiteBackground: true
},
   {
    id: "medal3",
    title: "За умение радоваться каждому мгновению и замечать красоту вокруг",
    material: "",
    image: "./assets/medals/medal3.png",
    author: "Виктория Михеева",
    authorFrom: "Виктории Михеевой",
    message: "Ирина, желаю Вам крепкого здоровья, ярких и незабываемых эмоций, много приятностей, вкусностей и полезностей, и побольше времени на любимые занятия!",
    photo: "",
    whiteBackground: true
},
   {
    id: "medal4",
    title: "Марафонец корпоративного духа",
    material: "",
    image: "./assets/medals/medal4.png",
    author: "Наталья Курьянович",
    authorFrom: "Натальи Курьянович",
    message: "Ирина - вы тот самый человек, который сочетает в себе чёткость и строгость с потрясающим чувством юмора, а ваша любовь к бегу заряжает энергией всех вокруг.\n\nЖелаю вам лёгких дистанций, ярких финишей, много путешествий и классных событий. Пусть каждый день приносит радость, а рядом всегда будут те, кто ценит и поддерживает вас так же, как вы поддерживаете других!\n\nСчастья, здоровья и новых побед! 🏅",
    photo: "",
    whiteBackground: true
},
  { id: 'inspiration', title: 'За умение вдохновлять', material: 'Золото · бордовая лента', image: './assets/medals/inspiration.svg', author: '', message: '', photo: '' },
  { id: 'belief', title: 'За веру в людей', material: 'Бронза · синяя лента', image: './assets/medals/belief.svg', author: '', message: '', photo: '' },
  { id: 'courage', title: 'За смелость быть собой', material: 'Золото · сливовая лента', image: './assets/medals/courage.svg', author: '', message: '', photo: '' },
  { id: 'humor', title: 'За чувство юмора', material: 'Серебро · охристая лента', image: './assets/medals/humor.svg', author: '', message: '', photo: '' },
  { id: 'character', title: 'За характер', material: 'Бронза · графитовая лента', image: './assets/medals/character.svg', author: '', message: '', photo: '' },
  { id: 'forward', title: 'За движение вперёд', material: 'Золото · изумрудная лента', image: './assets/medals/forward.svg', author: '', message: '', photo: '' },
  { id: 'unity', title: 'За умение объединять', material: 'Серебро · бордовая лента', image: './assets/medals/unity.svg', author: '', message: '', photo: '' },
  { id: 'support', title: 'За поддержку в нужный момент', material: 'Бронза · терракотовая лента', image: './assets/medals/support.svg', author: '', message: '', photo: '' },
  { id: 'unseen', title: 'За победы, которых никто не видит', material: 'Золото · тёмно-синяя лента', image: './assets/medals/unseen.svg', author: '', message: '', photo: '' }
];
