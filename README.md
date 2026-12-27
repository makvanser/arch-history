# История архитектуры · Arch History

**[Открыть атлас на русском](https://makvanser.github.io/arch-history/?lang=ru#atlas) · [Explore in English](https://makvanser.github.io/arch-history/?lang=en#atlas)**

Как римляне перекрыли куполом зал Пантеона? Что связывает микенские дворцы с греческими храмами? В этом интерактивном 3D-атласе можно проследить историю архитектуры от неолита до наших дней, сравнить памятники разных культур и разобраться, как менялись строительные технологии.

[![Древний Рим в атласе. Аппиева дорога, мост Фабриция, Колизей и другие памятники на общей временной оси](.github/rome.png)](https://makvanser.github.io/arch-history/?lang=ru#rome)

## Три маршрута для знакомства

- **[Египет](https://makvanser.github.io/arch-history/?lang=ru#chapter:egypt)** — сравните [Ломаную](https://makvanser.github.io/arch-history/?lang=ru#bent-pyramid) и [Красную](https://makvanser.github.io/arch-history/?lang=ru#red-pyramid) пирамиды. Посмотрите сбоку, как меняется наклон граней.
- **[Древняя Греция](https://makvanser.github.io/arch-history/?lang=ru#chapter:greece)** — рассмотрите [Парфенон](https://makvanser.github.io/arch-history/?lang=ru#greece) и [Эрехтейон](https://makvanser.github.io/arch-history/?lang=ru#ionic). Сравните расположение портиков.
- **[Рим](https://makvanser.github.io/arch-history/?lang=ru#rome)** — начните с [римского бетона](https://makvanser.github.io/arch-history/?lang=ru#concrete), перейдите к [Пантеону](https://makvanser.github.io/arch-history/?lang=ru#pantheon) и загляните в [десять книг Витрувия](https://makvanser.github.io/arch-history/?lang=ru#vitruvius).

## Как читать граф

В атласе **184 модели, 19 учебных разделов и 282 связи**. В исходном ракурсе время идёт слева направо. Одновременно существовавшие традиции можно рассматривать рядом. Масштаб шкалы меняется между историческими интервалами.

Нажмите на название культуры, затем на модель или светящуюся точку. В карточке доступны фотографии, датировки, сведения о конструкции и ссылки на источники. Модели схематичны, пропорции приблизительны. Для утраченных сооружений возможны разные варианты реконструкции.

| Действие | Управление |
| --- | --- |
| Вращать | Левая кнопка мыши |
| Сдвигать | Shift + левая кнопка мыши |
| Приблизить или отдалить | Колесо мыши или щипок на экране |
| Перейти к другой дате | Нижний ползунок |
| Найти объект | `/` |
| Закрыть карточку | `Esc` |

## Локальный запуск

В репозитории лежит готовый статический сайт. Для обычного запуска нужны только файлы атласа и современный браузер с JavaScript. Сборка, Node.js, Bob и установка библиотек не требуются.

**Самый простой способ для Windows, macOS и Linux**

1. [Скачайте ZIP](https://github.com/makvanser/arch-history/archive/refs/heads/main.zip) или выберите **Code → Download ZIP**.
2. Распакуйте архив целиком. В каталоге `arch-history-main` рядом с `index.html` должны остаться `assets/`, `app.js`, `data.js`, `models.js`, `style.css` и `column.svg`.
3. Откройте `index.html` двойным щелчком. В Windows используйте Проводник, в macOS — Finder, в Linux — файловый менеджер. Если открывается редактор, выберите «Открыть с помощью» и свой браузер.

Фотографии, модели и тексты работают офлайн. Интернет нужен для перехода к внешним источникам. Для полного отображения голограмм включите WebGL и аппаратное ускорение браузера.

**Через Git и локальный сервер**

Если Git уже установлен, вместо скачивания ZIP выполните в PowerShell или терминале команды ниже.

```sh
git clone https://github.com/makvanser/arch-history.git
cd arch-history
```

Если браузер ограничивает доступ к локальным файлам, откройте терминал в папке с `index.html` и запустите одну команду с Python 3.

| Система | Команда |
| --- | --- |
| Windows · PowerShell | `py -3 -m http.server 8000 --bind 127.0.0.1` |
| macOS · Terminal | `python3 -m http.server 8000 --bind 127.0.0.1` |
| Linux и другие системы с Python 3 | `python3 -m http.server 8000 --bind 127.0.0.1` |

Откройте [атлас на этом компьютере](http://127.0.0.1:8000/?lang=ru#atlas). Оставьте терминал открытым на время просмотра. Чтобы остановить сервер, нажмите **Ctrl + C**. Если порт занят, замените 8000 на 8080 в команде и адресе.

**Другие платформы и мобильные устройства.** Можно использовать любой локальный сервер статических файлов. Укажите распакованную папку как корень сайта и откройте адрес, который покажет приложение. Если устройство не позволяет открыть папку как сайт, доступна [версия в браузере](https://makvanser.github.io/arch-history/?lang=ru#atlas).

## Как помочь проекту

**[Участвовать в проекте / Contributing](CONTRIBUTING.md)** · [Рецепты 3D-моделей / Model recipes](docs/model-recipes.md).

Заметили спорную датировку, ошибку в модели или хотите предложить памятник? [Отправьте заявку](https://github.com/makvanser/arch-history/issues/new?template=atlas-submission.yml) с готовыми материалами и ссылками на источники. Все материалы проверяются владельцем; прямого доступа к записи в репозиторий нет.

## English

[Arch History](https://makvanser.github.io/arch-history/?lang=en#atlas) is a bilingual, interactive 3D atlas of architecture from the Neolithic to the present. Explore **184 models across 19 chapters**, follow connections between buildings and construction techniques, and compare traditions that developed at the same time.

Start with [Ancient Egypt](https://makvanser.github.io/arch-history/?lang=en#chapter:egypt), [Ancient Greece](https://makvanser.github.io/arch-history/?lang=en#chapter:greece), or [Rome](https://makvanser.github.io/arch-history/?lang=en#rome). Select a model to see photographs, dates and sources. Models are schematic and proportions are approximate.

Drag to orbit, Shift-drag to pan, and scroll or pinch to zoom. Press `/` to search and `Esc` to return. [Submit a correction, building or model for owner review](https://github.com/makvanser/arch-history/issues/new?template=atlas-submission.yml). Only the owner can approve and publish contributions.

### Run locally

[Download the ZIP](https://github.com/makvanser/arch-history/archive/refs/heads/main.zip), extract the entire folder and open **index.html** in a modern browser. No build or package installation is required. Keep the assets and scripts together. WebGL enables full 3D rendering.

If local files are restricted, open a terminal in the extracted folder and run the command for your system. This optional method requires Python 3.

- **Windows** — `py -3 -m http.server 8000 --bind 127.0.0.1`
- **macOS and Linux** — `python3 -m http.server 8000 --bind 127.0.0.1`
- **Other platforms** — serve the extracted directory with a local static file server.

[Open the local English atlas](http://127.0.0.1:8000/?lang=en#atlas). Press **Ctrl + C** in the terminal to stop the Python server.

---

The site runs in a browser using JavaScript and WebGL. The 156 additional models were created with [Bob](https://github.com/Bndrwe/bob). Photo credits and licensing details appear alongside the images in the atlas.

## License & authorship / Лицензии и авторство

**© 2026 Ivan Makogon — Creator of Arch History Atlas.**

- **Software / Код:** [GNU Affero General Public License v3.0 (AGPL-3.0-only)](LICENSE). You may use, modify and redistribute the licensed software, including commercially, under its terms. Distributed modified versions, and modified versions made available for remote network interaction, must provide corresponding source under the applicable license terms.
- **Original educational content / Оригинальный учебный контент:** [CC BY-SA 4.0](LICENSE-CONTENT.md), including the project's original texts, illustrations and schematic 3D model data, to the extent that the project's rights holders own the relevant rights. Give credit, identify changes and preserve the applicable ShareAlike terms.
- **Third-party material / Сторонние материалы:** photographs, fonts, source materials and rights in depicted architecture are not relicensed; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The official project is [Arch History Atlas](https://makvanser.github.io/arch-history/). The repository contains the browser-ready site and the editable authoring snapshot in [src/](src/), model meshes in [assets/models/](assets/models/), and the build/generation workflow. The authoring preview may contain newer revisions awaiting review and deployment.

Атлас открыт для свободного использования, в том числе коммерческого, на условиях указанных лицензий. Лицензии не отменяют авторские права. Редактируемые карточки, исходники сборки и рецепты моделей доступны в [src/](src/); правила участия и проверки описаны в [CONTRIBUTING.md](CONTRIBUTING.md).
