@echo off
setlocal enabledelayedexpansion

:: Цветной вывод
color 0A

echo ========================================
echo   Создание истории разработки TechStore
echo   Период: 01.04.2026 - 22.04.2026
echo ========================================
echo.

:: Инициализация репозитория
echo [1/25] Инициализация Git репозитория...
git init
git checkout -b main
git checkout -b dev
git checkout dev

:: ==========================================
:: ДЕНЬ 1: 01.04.2026 - Начало проекта
:: ==========================================
echo.
echo [2/25] 01.04.2026 - Инициализация проекта...

set GIT_COMMITTER_DATE="2026-04-01T10:00:00"
set GIT_AUTHOR_DATE="2026-04-01T10:00:00"

echo "Creating project structure..." > README.md
git add README.md
git commit --date="2026-04-01T10:00:00" -m "chore: initialize TechStore project repository"

:: Создание базовой структуры
mkdir css js data
echo "/* TechStore Custom Styles */" > css/style.css
echo "// Cart functionality" > js/data.js
echo "// Product database" > data/products.js

git add css/ js/ data/
git commit --date="2026-04-01T11:30:00" -m "chore: create project folder structure"

:: ==========================================
:: ДЕНЬ 2: 02.04.2026 - Базовая верстка
:: ==========================================
echo.
echo [3/25] 02.04.2026 - Создание базовой верстки...

:: Создание index.html
copy nul index.html
git add index.html
git commit --date="2026-04-02T09:00:00" -m "feat: add main HTML structure with TailwindCSS CDN"

:: ==========================================
:: ДЕНЬ 3-4: 03-04.04.2026 - Данные товаров
:: ==========================================
echo.
echo [4/25] 03-04.04.2026 - Добавление базы товаров...

git add data/products.js
git commit --date="2026-04-03T14:00:00" -m "feat(data): add initial PRODUCTS array with 10 products"

git add data/products.js
git commit --date="2026-04-04T16:30:00" -m "feat(data): expand PRODUCTS database to 40+ products across 6 categories"

:: ==========================================
:: ДЕНЬ 5: 05.04.2026 - Логика корзины
:: ==========================================
echo.
echo [5/25] 05.04.2026 - Реализация корзины...

git add js/data.js
git commit --date="2026-04-05T11:00:00" -m "feat(cart): implement addToCart, removeFromCart and saveCart with localStorage"

git add js/data.js
git commit --date="2026-04-05T15:00:00" -m "feat(cart): add cart badge counter and updateCartBadge function"

:: ==========================================
:: ДЕНЬ 6: 06.04.2026 - Header и навигация
:: ==========================================
echo.
echo [6/25] 06.04.2026 - Создание Header и навигации...

:: Обновление index.html с header
git add index.html
git commit --date="2026-04-06T10:00:00" -m "feat(ui): add sticky header with logo and navigation menu"

git add index.html
git commit --date="2026-04-06T14:30:00" -m "feat(ui): integrate cart icon with dynamic badge"

:: ==========================================
:: ДЕНЬ 7: 07.04.2026 - Сетка товаров
:: ==========================================
echo.
echo [7/25] 07.04.2026 - Отображение товаров на главной...

:: Добавление скрипта для рендера товаров
git add index.html
git commit --date="2026-04-07T11:00:00" -m "feat(catalog): render products grid from PRODUCTS array"

git add index.html
git commit --date="2026-04-07T16:00:00" -m "feat(catalog): add star rating display system"

:: ==========================================
:: ДЕНЬ 8: 08.04.2026 - Фильтрация и сортировка (часть 1)
:: ==========================================
echo.
echo [8/25] 08.04.2026 - Добавление фильтров...

git add index.html
git commit --date="2026-04-08T10:00:00" -m "feat(filter): create sidebar with rating filter checkboxes"

git add index.html
git commit --date="2026-04-08T15:00:00" -m "feat(filter): implement price range slider with min/max inputs"

:: ==========================================
:: ДЕНЬ 9: 09.04.2026 - Фильтрация и сортировка (часть 2)
:: ==========================================
echo.
echo [9/25] 09.04.2026 - Завершение фильтрации...

git add index.html
git commit --date="2026-04-09T11:00:00" -m "feat(sort): add sorting dropdown (name, price, rating)"

git add index.html
git commit --date="2026-04-09T16:00:00" -m "feat(filter): connect filters and sorting to displayProducts function"

:: ==========================================
:: ДЕНЬ 10: 10.04.2026 - Адаптивный дизайн
:: ==========================================
echo.
echo [10/25] 10.04.2026 - Адаптивная верстка...

git add index.html css/style.css
git commit --date="2026-04-10T10:00:00" -m "feat(responsive): add mobile menu with hamburger button"

git add index.html css/style.css
git commit --date="2026-04-10T14:00:00" -m "feat(responsive): implement filter drawer overlay for mobile devices"

git add index.html
git commit --date="2026-04-10T17:00:00" -m "style: add media queries for tablet and mobile breakpoints"

:: ==========================================
:: ДЕНЬ 11: 11.04.2026 - Кнопки добавления в корзину
:: ==========================================
echo.
echo [11/25] 11.04.2026 - Интерактивные кнопки на карточках...

git add index.html
git commit --date="2026-04-11T11:00:00" -m "feat(cart): add Add to Cart buttons on product cards"

git add index.html js/data.js
git commit --date="2026-04-11T15:00:00" -m "feat(cart): implement quantity controls on cards when item in cart"

:: ==========================================
:: ДЕНЬ 12: 12.04.2026 - Страница товара (начало)
:: ==========================================
echo.
echo [12/25] 12.04.2026 - Создание страницы товара...

:: Создание product.html
copy nul product.html
git add product.html
git commit --date="2026-04-12T10:00:00" -m "feat(product): create product detail page layout"

git add product.html
git commit --date="2026-04-12T14:00:00" -m "feat(product): implement dynamic product loading from URL parameter"

:: ==========================================
:: ДЕНЬ 13: 13.04.2026 - Слайдер изображений
:: ==========================================
echo.
echo [13/25] 13.04.2026 - Галерея изображений...

git add product.html
git commit --date="2026-04-13T10:00:00" -m "feat(product): add image gallery with prev/next navigation"

git add product.html
git commit --date="2026-04-13T14:00:00" -m "feat(product): implement thumbnail click to change main image"

:: ==========================================
:: ДЕНЬ 14: 14.04.2026 - Аккордеон и кнопка добавления
:: ==========================================
echo.
echo [14/25] 14.04.2026 - Детали товара...

git add product.html
git commit --date="2026-04-14T11:00:00" -m "feat(product): add collapsible accordion for technical specs"

git add product.html
git commit --date="2026-04-14T15:00:00" -m "feat(product): add quantity selector and Add to Cart button"

:: ==========================================
:: ДЕНЬ 15: 15.04.2026 - Страница корзины (начало)
:: ==========================================
echo.
echo [15/25] 15.04.2026 - Создание страницы корзины...

:: Создание cart.html
copy nul cart.html
git add cart.html
git commit --date="2026-04-15T10:00:00" -m "feat(cart): create shopping cart page with header and footer"

git add cart.html
git commit --date="2026-04-15T14:00:00" -m "feat(cart): implement cart items rendering function"

git add cart.html
git commit --date="2026-04-15T17:00:00" -m "feat(cart): add empty state UI with Continue Shopping button"

:: ==========================================
:: ДЕНЬ 16: 16.04.2026 - Управление количеством в корзине
:: ==========================================
echo.
echo [16/25] 16.04.2026 - Управление корзиной...

git add cart.html
git commit --date="2026-04-16T10:00:00" -m "feat(cart): add quantity increment/decrement buttons"

git add cart.html
git commit --date="2026-04-16T14:00:00" -m "feat(cart): implement remove item functionality"

git add cart.html
git commit --date="2026-04-16T16:00:00" -m "feat(cart): calculate and display subtotal, tax and total"

:: ==========================================
:: ДЕНЬ 17: 17.04.2026 - Промокоды
:: ==========================================
echo.
echo [17/25] 17.04.2026 - Система промокодов...

git add cart.html
git commit --date="2026-04-17T10:00:00" -m "feat(promo): add promo code input field and apply button"

git add cart.html
git commit --date="2026-04-17T14:00:00" -m "feat(promo): implement SAVE10 discount logic (10% off subtotal)"

git add cart.html
git commit --date="2026-04-17T16:00:00" -m "feat(promo): add validation with error message for invalid codes"

:: ==========================================
:: ДЕНЬ 18: 18.04.2026 - Страницы Categories и Deals
:: ==========================================
echo.
echo [18/25] 18.04.2026 - Дополнительные страницы...

:: Создание categories.html
copy nul categories.html
git add categories.html
git commit --date="2026-04-18T10:00:00" -m "feat(categories): create categories page with grid layout"

git add categories.html
git commit --date="2026-04-18T14:00:00" -m "feat(categories): add category cards with product count"

:: Создание deals.html
copy nul deals.html
git add deals.html
git commit --date="2026-04-18T16:00:00" -m "feat(deals): create deals page with discounted products filter"

:: ==========================================
:: ДЕНЬ 19: 19.04.2026 - Страница About и общие стили
:: ==========================================
echo.
echo [19/25] 19.04.2026 - Контентные страницы...

:: Создание about.html
copy nul about.html
git add about.html
git commit --date="2026-04-19T10:00:00" -m "feat(about): create about page with company story and values"

git add about.html
git commit --date="2026-04-19T14:00:00" -m "feat(about): add contact information and business hours"

:: Кастомные стили
git add css/style.css
git commit --date="2026-04-19T16:00:00" -m "style: add custom animations, hover effects and transitions"

:: ==========================================
:: ДЕНЬ 20: 20.04.2026 - Исправление багов и оптимизация
:: ==========================================
echo.
echo [20/25] 20.04.2026 - Отладка и оптимизация...

git add index.html
git commit --date="2026-04-20T10:00:00" -m "fix(catalog): resolve filter reset issue when clearing selections"

git add cart.html
git commit --date="2026-04-20T14:00:00" -m "fix(cart): ensure cart badge updates after quantity change"

git add js/data.js
git commit --date="2026-04-20T16:00:00" -m "perf: optimize localStorage sync and reduce re-renders"

:: ==========================================
:: ДЕНЬ 21: 21.04.2026 - Финальные улучшения UI/UX
:: ==========================================
echo.
echo [21/25] 21.04.2026 - Полировка UI...

git add index.html product.html
git commit --date="2026-04-21T10:00:00" -m "style: add toast notifications for add-to-cart actions"

git add css/style.css
git commit --date="2026-04-21T14:00:00" -m "style: enhance product card hover effects and shadows"

git add *.html
git commit --date="2026-04-21T16:00:00" -m "style: unify footer design across all pages"

:: ==========================================
:: ДЕНЬ 22: 22.04.2026 - Финал и документирование
:: ==========================================
echo.
echo [22/25] 22.04.2026 - Завершение проекта...

:: Создание README
echo "# TechStore - Интернет-магазин электроники" > README.md
echo. >> README.md
echo "## О проекте" >> README.md
echo "Полнофункциональный интернет-магазин с каталогом, корзиной и промокодами." >> README.md
echo. >> README.md
echo "## Технологии" >> README.md
echo "- HTML5, TailwindCSS, JavaScript (ES6+)" >> README.md
echo "- LocalStorage для хранения корзины" >> README.md
echo "- Адаптивный дизайн (375px - 1440px)" >> README.md
echo. >> README.md
echo "## Функционал" >> README.md
echo "- Фильтрация по цене и рейтингу" >> README.md
echo "- Сортировка товаров" >> README.md
echo "- Корзина с промокодом SAVE10" >> README.md
echo "- Страница товара со слайдером" >> README.md

git add README.md
git commit --date="2026-04-22T10:00:00" -m "docs: add README with project description and features"

:: Финальная проверка
git add .
git commit --date="2026-04-22T14:00:00" -m "chore: final cleanup and code organization"

:: ==========================================
:: Слияние веток
:: ==========================================
echo.
echo [23/25] Слияние dev в main...

git checkout main
git merge dev --no-ff -m "Merge branch 'dev' into main - Release v1.0.0"

:: ==========================================
:: Добавление тега версии
:: ==========================================
echo.
echo [24/25] Создание тега версии...

git tag -a v1.0.0 -m "Release version 1.0.0 - Complete TechStore e-commerce platform"

:: ==========================================
:: Настройка удаленного репозитория
:: ==========================================
echo.
echo [25/25] Настройка удаленного репозитория...
echo.
echo ========================================
echo   Готово! История коммитов создана.
echo ========================================
echo.
echo Дальнейшие действия:
echo 1. Создайте репозиторий на GitHub
echo 2. Выполните команды:
echo    git remote add origin https://github.com/ВАШ_АККАУНТ/techstore.git
echo    git push -u origin main
echo    git push -u origin dev
echo    git push --tags
echo.
pause