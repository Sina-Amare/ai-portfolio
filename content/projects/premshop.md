# PremShop

## What PremShop is
PremShop (پرم‌شاپ) is Sina's own business and his most important project: an online shop for digital subscriptions and gift cards, in Persian. It is launched and live at premshop.ir, and the code is public at github.com/Sina-Amare/premshop. Sina is the founder. Since 2026 he has built it from zero, and he runs all of it from Tehran: the idea, the product, the design, the code and the daily operations.

## The problem PremShop solves
It is hard for people in Iran to buy a subscription directly from most foreign services, so a shop has to stand in between. Then the buyer has a new worry: paying and getting nothing. PremShop answers it with plain facts. A product page states the plans, the delivery time and the warranty before anyone pays, and the order page says what happens next. Sina runs the shop alone, so the software does the careful part: it takes orders accurately, keeps account details safe and holds him to what the page promised.

## What Sina built in PremShop
Sina built both sides of PremShop. The buyer's side has a Persian right-to-left storefront, a search that understands different ways of typing Persian, sign-in with a one-time code by SMS or Telegram, a cart, checkout, an order page with encrypted delivery, warranty claims, refunds, reviews and renewals. A Telegram bot tells buyers about their orders. The operator's side is a panel in Persian and English for products, orders, payments, refunds and reviews. Behind them, scheduled jobs look after delivery times, reminders and daily checks of the books.

## How an order works in PremShop
A buyer fills a cart, signs in with a phone number and a one-time code, and places the order. At checkout the server works out the price, the stock and the discount again, so an old open page can't decide what someone pays. Once the payment is confirmed, the delivery clock starts. When the order is delivered, the buyer gets a Telegram message if their account is linked, otherwise an email, and opens the account details on the order page with a one-time code. Afterwards they can make a warranty claim, write a review or renew.

## How PremShop protects money and private details
Checkout claims the stock and the discount in one database transaction, so two people who buy the last item at the same moment can't both get it. A test runs both on separate connections and checks that one order exists and the other buyer's cart is intact. An order item has seven states, and the code allows 11 of the 49 possible moves between them. PostgreSQL itself refuses to delete a refund, to let refunds exceed the payment, or to mark one done without a recorded transfer. Account details are stored encrypted. Every time someone opens them, Sina included, it is recorded before anything is decrypted, and old details are deleted on a schedule. Messages never contain them. The exact security settings stay private.

## How PremShop is tested and released
PremShop runs more than 6,000 automated tests on every code change, over 1,000 of them in a real browser, against a real PostgreSQL database. Key pages are also scanned for accessibility problems at phone and desktop sizes. The same checks build the server image and rehearse a release on a test machine: a first deploy, a deliberately broken version that has to give way to the previous one by itself, a rollback, and a restore from backup. If the restored data can't be decrypted, the site stays closed. More than 150 pull requests were merged between October and December 2026, every one with green checks. The main branch refuses a change while a required check is red, and that includes Sina's own.

## PremShop tech stack
PremShop is built with Python 3.14, Django 5.2 and PostgreSQL 15, with Redis 7 for caching and Huey for background and scheduled jobs. Pages are rendered on the server, right to left, and styled with Tailwind CSS 4, so there is no separate front-end framework or REST API. The operator's panel extends the Django admin with django-unfold. pytest, Playwright and axe-core test it, GitHub Actions runs those checks, and Docker, gunicorn and nginx serve it. The shop itself has no AI feature.

## Ordering from PremShop
To see what PremShop sells, place an order or follow one, go to the shop itself, premshop.ir. The plans, the ways to pay and the delivery times are all there. The assistant on Sina's portfolio has no connection to the shop's system, so it can't quote a price, take an order or check one. For a question about an order, use the order page or the contact details on premshop.ir. To talk with Sina about the business, email sinaamareh0263@gmail.com.

## PremShop's trade-offs and limits
One person runs PremShop, which limits how many orders a day it can take. A release shows visitors a maintenance page while it runs. The accessibility checks are automatic and run in one browser engine, so they don't replace a test with a screen reader. There is no public API, because only PremShop's own pages and its Telegram bot would use it. Sales, customer numbers, suppliers and costs are private.

## پرم‌شاپ چیه
پرم‌شاپ (PremShop) کسب‌وکار خود سیناست: یه فروشگاه آنلاین فارسی برای اشتراک‌های دیجیتال و گیفت‌کارت. لانچ شده و آدرسش premshop.ir هست. سینا بنیان‌گذارشه؛ خودش از صفر ساخته و همه‌چیزش با خودشه: ایده، محصول، طراحی، کد و کارهای روزمره. خریدار با شمارهٔ موبایل و کد یک‌بارمصرف وارد می‌شه و سفارش می‌ده. بعد از تأیید پرداخت، زمان تحویل شروع می‌شه و آخرش اطلاعات خریدش رو با یه کد یک‌بارمصرف توی صفحهٔ سفارش باز می‌کنه. گارانتی، بازپرداخت، نظر خریدار و تمدید هم داره. قیمت و محصول‌ها روی خود سایته. آمار فروش، تعداد مشتری و درآمد خصوصیه و سینا اینجا نمی‌گه. کدش عمومیه: github.com/Sina-Amare/premshop

## پرم‌شاپ چطور ساخته و تست شده
پرم‌شاپ با Django و PostgreSQL ساخته شده. اگه دو نفر هم‌زمان آخرین موجودی رو بخوان، فقط سفارش یکی ثبت می‌شه و سبد خرید اون یکی دست‌نخورده می‌مونه. خود دیتابیس هم نمی‌ذاره بازپرداخت از مبلغ پرداخت بیشتر بشه. اطلاعات خریدار رمزنگاری‌شده ذخیره می‌شه و هر بار که کسی بازش کنه، ثبت می‌شه. با هر تغییر کد بیشتر از ۶۰۰۰ تست خودکار اجرا می‌شه که بیشتر از ۱۰۰۰ تاش توی مرورگر واقعیه، و انتشار نسخهٔ جدید، برگشت به نسخهٔ قبل و بازیابی بکاپ هم تمرین می‌شه.
