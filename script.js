const SUPABASE_URL = "https://kifpdolysvtyyebxikhk.supabase.co";
const SUPABASE_KEY = "sb_publishable_d07O_c_TJ3NWfEVpePm4_Q_zE4bw9WL";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// В каждой номинации — только варианты из списка премии.
const nominations = {
  "🎮 CS года": ["М12", "Флекси", "Ексайз", "Фокус"],
  "🔥 Fortnite года": ["Бен", "Темыч", "Флекси", "Ментикс"],
  "😂 Мем года": ["Хехаль", "Темыч", "М12"],
  "🚀 Завоз года": ["Темыч", "Ваааа", "М12", "Параплан", "Хехаль со своим аутизмом", "Вадим", "Свио"],
  "🍪 Кукич года": ["М12", "Бен", "Темыч", "Хахаль", "Флекси", "Ексайз", "Вадим"],
  "🎭 Косплей года": ["Темыч — Мелстрой", "Испуг", "Хехаль — на тупого", "М12 — на лётчика"],
  "💡 Проект года": ["М12 — путь к 2000K Elo", "Инкмейт", "Темыч — стать про-игроком", "Изоляция", "Бен, Ексайз, Никита — токен"],
  "🗣️ Слово-паразит года": ["Куколд", "говно", "даун"],
  "📅 Событие года": ["Ексайз пошёл в зал", "М12 апнул 2000K матчей", "Темыч апнул 1000 PR"],
  "📈 Импрув года — CS": ["Саня", "Ексайз", "Флекси", "Темыч"],
  "📈 Импрув года — Fortnite": ["Бен", "Темыч", "Флекси", "Ментикс"],
  "🔄 Камбэк года": ["Резник", "Зеленский", "Твич", "Темыч залетел в Fortnite", "Фокус вернулся"],
  "⚔️ Конфликт года": ["Бен vs Темыч", "Никита vs Темыч", "М12 vs Темыч", "Пухлые vs Сквад", "Нищевая страна"],
  "🆕 Геймплейное нововведение года": ["Токен", "Курицы в CS"],
  "🏆 Лучший момент": [],
  "❤️ Лучшая пара": ["Макс и Камиля", "Вадим и Мария", "Фокус и Полина", "Бен и Аня", "Темыч и рука"],
  "⚡ Прайм года": ["Штурвал Макс", "Параплан Макс", "Хехаль на инвалидной коляске", "Темыч Немо", "Флекси кешкапы"],
  "🎮 Игра года": ["Fortnite", "CS", "Deadlock"],
  "🤝 Коллаба года": ["Atom и Темыч", "хуй M12 и рот Темыча"],
  "🎯 Клатч года": [],
  "🎬 Момент года": ["Темыч кук Хехаль пидор", "Биг НТ", "M12 10lvl", "Вадим шахматы", "Токен", "Вадим КС"],
  "📺 Стример года": ["Макс", "Марк", "Бен"],
  "📱 Тиктокер года": ["Макс", "Фокус", "Ярик"]
};

function showNominations() {
  document.getElementById("nominations").scrollIntoView({ behavior: "smooth" });
}

async function createNominations() {
  const container = document.getElementById("nomination-list");
  const connectionStatus = document.getElementById("connection-status");
  if (!container) return;

  connectionStatus.textContent = "Подключаемся к голосованию...";

  const { data: authData, error: authError } = await db.auth.signInAnonymously();

  if (authError) {
    connectionStatus.textContent = "Ошибка подключения: " + authError.message;
    console.error(authError);
    return;
  }

  const voterId = authData.user.id;
  container.innerHTML = "";

  Object.entries(nominations).forEach(([nomination, candidates]) => {
    const card = document.createElement("article");
    card.className = "nomination-card";
    card.dataset.nomination = nomination.toLowerCase();

    const title = document.createElement("h3");
    title.textContent = nomination;
    card.appendChild(title);

    if (candidates.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-note";
      empty.textContent = "Номинанты будут добавлены позже";
      card.appendChild(empty);
      container.appendChild(card);
      return;
    }

    const select = document.createElement("select");
    const firstOption = document.createElement("option");
    firstOption.value = "";
    firstOption.textContent = "Выбери номинанта";
    select.appendChild(firstOption);

    candidates.forEach(person => {
      const option = document.createElement("option");
      option.value = person;
      option.textContent = person;
      select.appendChild(option);
    });

    const button = document.createElement("button");
    button.className = "vote-button";
    button.textContent = "ОТДАТЬ ГОЛОС";

    const status = document.createElement("p");
    status.className = "vote-status";

    button.onclick = async () => {
      const choice = select.value;
      if (!choice) {
        status.textContent = "Сначала выбери номинанта!";
        status.classList.add("error");
        return;
      }

      button.disabled = true;
      status.classList.remove("error");
      status.textContent = "Сохраняю голос...";

      try {
        const { error } = await db.from("votes").upsert({
          voter_id: voterId,
          nomination: nomination,
          candidate: choice
        }, { onConflict: "voter_id,nomination" });

        if (error) {
          status.textContent = "Ошибка: " + error.message;
          status.classList.add("error");
          console.error(error);
          return;
        }

        status.textContent = "✓ Голос сохранён: " + choice;
        button.textContent = "ИЗМЕНИТЬ ГОЛОС";
      } catch (error) {
        status.textContent = "Ошибка соединения с базой";
        status.classList.add("error");
        console.error(error);
      } finally {
        button.disabled = false;
      }
    };

    card.appendChild(select);
    card.appendChild(button);
    card.appendChild(status);
    container.appendChild(card);
  });

  connectionStatus.textContent = "Голосование подключено. Выбирай номинантов!";
}

document.getElementById("search").addEventListener("input", event => {
  const query = event.target.value.toLowerCase().trim();
  document.querySelectorAll(".nomination-card").forEach(card => {
    card.classList.toggle("hidden", !card.dataset.nomination.includes(query));
  });
});

window.showNominations = showNominations;
createNominations();
console.log("SCRIPT ЗАГРУЗИЛСЯ");
