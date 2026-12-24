# PremShop

## What PremShop is
PremShop (پرم‌شاپ) is Sina's own business and his most important project: an online shop for digital subscriptions and gift cards, in Persian. It is launched and live at premshop.ir, and the code is public at github.com/Sina-Amare/premshop. The idea was Sina's. In 2026 he built it from zero and launched it, and he runs all of it from Tehran: the product, the design, the code and the daily operations.

## The problem PremShop solves
It is hard for people in Iran to buy a subscription directly from most foreign services, so a shop has to stand in between. Then the buyer has a new worry: paying and getting nothing. PremShop answers it with plain facts. A product page states the plans, the delivery time and the warranty before anyone pays, and the order page says what happens next. Every order can then be followed step by step, and the account details reach only the buyer.

## What Sina built in PremShop
Sina built both sides of PremShop. The buyer's side has a Persian right-to-left storefront, sign-in with a one-time code by SMS or Telegram, a cart, checkout, an order page, warranty claims, refunds and reviews. A subscription is renewed with one click, and a reminder comes before it runs out. The search understands the different ways people type Persian. The operator's side is one panel, in Persian and English, for products, orders, refunds, reviews and reports, made so that one person can run the shop: campaigns start on time, reminders go out by themselves, and new orders can be paused for holidays. Buyers can also sign in with Telegram and follow their order in the shop's bot.

## How an order works in PremShop
A buyer fills a cart, signs in with a phone number and a one-time code, and places the order. At checkout the server works out the price, the stock and the discount again, so an old open page can't decide what someone pays. Once the payment is confirmed, the delivery clock starts. When the order is delivered, the buyer gets a Telegram message if their account is linked, otherwise an email, and opens the account details on the order page with a one-time code. If Telegram is down, the order itself isn't touched: an email goes out instead when the buyer has given an address, and failed messages are tried again for a few hours. No message ever contains account details. Afterwards they can make a warranty claim, write a review or renew.

## How PremShop protects money and private details
At checkout, the price, the stock and the discount are worked out again on the server and claimed in one database transaction. Rules inside PostgreSQL itself guard the money: refunds can't add up to more than the payment, and the history of an order can't be rewritten, so a bug in the Python code can't get past them either. Account details are stored encrypted, every time someone opens them it is recorded first, and old details are deleted on a schedule. Messages never contain them. The exact security settings stay private.

## How PremShop is tested and released
Every change to PremShop goes through a pull request, and GitHub Actions runs the unit tests, the tests in a real browser and the accessibility checks, against a real PostgreSQL database. The same run builds the Docker image and rehearses a release on a test machine: a first deploy, a deliberately broken version that has to give way to the previous one by itself, a rollback, and a restore from backup. The main branch refuses a change while a required check is red, and that includes Sina's own.

## PremShop technical notes
One codebase runs as two processes. Django renders the pages itself, with no separate front end, and a second process with Huey and Redis sends order news and renewal reminders and runs the Telegram bot, so a buyer never waits for any of them. Messages about an order go into a queue inside PostgreSQL only after the change itself is saved. If Telegram or email is down, the order is untouched and the message is tried again, up to six times over a few hours. For search, product names are stored in one uniform spelling and every query goes through the same step: Arabic letters, half-spaces, vowel marks and three kinds of digits all become one form, and PostgreSQL's trigram search catches typing mistakes.

## PremShop tech stack
PremShop is built with Python 3.14, Django 5.2 and PostgreSQL 15, with Redis 7 for caching and Huey for background and scheduled jobs. Pages are rendered on the server, right to left, and styled with Tailwind CSS 4, so there is no separate front-end framework or REST API. The operator's panel extends the Django admin with django-unfold. pytest, Playwright and axe-core test it, GitHub Actions runs those checks, and Docker, gunicorn and nginx serve it. The shop itself has no AI feature.

## Ordering from PremShop
To see what PremShop sells, place an order or follow one, go to the shop itself, premshop.ir. The plans, the ways to pay and the delivery times are all there. The assistant on Sina's portfolio has no connection to the shop's system, so it can't quote a price, take an order or check one. For a question about an order, use the order page or the contact details on premshop.ir. To talk with Sina about the business, email sinaamareh0263@gmail.com.

## PremShop's trade-offs and limits
A release shows visitors a maintenance page while it runs. The accessibility checks are automatic and run in one browser engine, so they don't replace a test with a screen reader. There is no public API, because only PremShop's own pages and its Telegram bot would use it. Sales, customer numbers, suppliers and costs are private.

## پرم‌شاپ چیه
پرم‌شاپ (PremShop) فروشگاه آنلاین خود سیناست که توش می‌شه اشتراک و گیفت‌کارت سرویس‌های خارجی رو با تومان خرید. از ایده و طراحی تا کدنویسی و راه‌اندازی با خودش بوده و الان هم خودش می‌گردونتش. لانچ شده و آدرسش premshop.ir هست. بیشتر سرویس‌های خارجی پولشون رو به دلار می‌گیرن و خریدار ایرانی هم نگرانه که پول بده و چیزی دستش نرسه؛ برای همین زمان تحویل و گارانتی قبل از پرداخت معلومه و سفارش قدم‌به‌قدم پیگیری می‌شه. خریدار می‌تونه با تلگرام وارد بشه، سفارشش رو توی همون ربات دنبال کنه و اشتراکش رو با یه کلیک تمدید کنه. اگه تلگرام قطع باشه، سفارش سر جاشه و روی خود سایت پیگیری می‌شه؛ پیام هم دوباره فرستاده می‌شه یا با ایمیل میاد. مشخصات اکانت هیچ‌وقت توی پیام نیست و فقط توی صفحهٔ سفارش باز می‌شه. قیمت و محصول‌ها روی خود سایته. آمار فروش، تعداد مشتری و درآمد خصوصیه و سینا اینجا نمی‌گه. کدش عمومیه: github.com/Sina-Amare/premshop

## پرم‌شاپ چطور ساخته و تست شده
پرم‌شاپ با Django، PostgreSQL و Redis ساخته شده. صفحه‌ها رو خود Django رندر می‌کنه و خبر سفارش‌ها، یادآوری تمدید و ربات تلگرام توی یه پروسهٔ جدا اجرا می‌شن تا خریدار منتظر هیچ‌کدومشون نمونه. اگه تلگرام یا ایمیل قطع باشه، سفارش سر جاشه و پیام توی چند ساعت تا شش بار دوباره امتحان می‌شه. جستجو هم با هر جور تایپ کردن فارسی کنار میاد: حروف عربی، نیم‌فاصله، سه جور رقم و حتی غلط تایپی. قانون‌های پول توی خود دیتابیسه و جمع بازپرداخت‌ها از مبلغ پرداخت بیشتر نمی‌شه. هر تغییر با GitHub Actions تست می‌شه و انتشار، برگشت به نسخهٔ قبل و برگردوندن بکاپ هم قبلش تمرین می‌شن.
