# Pooya Workshop

## What Pooya Workshop is
Pooya Workshop is a Persian website and admin panel for a cabinet maker, built by Sina in 2026. Its Persian name is «کارگاه پویا». The site is live at pooya-choob.vercel.app, and the code is public at github.com/Sina-Amare/pooya-workshop. Visitors browse kitchens, wardrobes, coffee bars and nightstands, filter them by category or material, search in Persian and share a page. New entries and photos are added through a simple admin panel, usually from a phone. It is a portfolio, so there are no prices and no online orders. The repository has no licence file, so anyone can read the code, but it is not open source.

## The problem Pooya Workshop solves
People choose a cabinet maker by looking at photos, and Pooya Workshop is made to be shared on Instagram, so it has to work on a phone first. The person who updates it isn't a developer and usually works from a phone too. The photos come in every shape and size. Sina designed and built the site and its admin panel so that adding an entry takes no technical knowledge and every photo still fits its place on the page.

## The Pooya Workshop admin panel
The admin panel of Pooya Workshop has three sections: portfolio entries, categories, and contact details with the about text. On a phone they sit in a bar at the bottom of the screen. Entries can be added, edited, reordered and deleted, and each one can have several photos, with one chosen as the main photo. The wording is plain, everyday Persian, and if a contact link is wrong, the panel explains the problem instead of saving it. It also warns about unsaved changes when someone moves to another section. The panel is protected by a password, and repeated wrong attempts are blocked for a while.

## How Pooya Workshop handles photos
When someone adds a photo to Pooya Workshop, the browser first shrinks a large one to at most 2,560 pixels, which saves mobile data. The server then checks that the file is an image under 10 MB, turns it the right way up, limits it to 2,400 pixels, converts it to WebP and drops hidden details such as location. A framing tool lets the person tap the part of a photo that must stay visible, with live previews of an upright and a wide frame. The site keeps that point in view when it crops the photo. A photo nobody adjusts stays centred. On the public site, visitors can open photos full screen.

## Persian search in Pooya Workshop
The same Persian word can be typed in different ways: with Arabic or Persian letters, joined up, with a space or with a half-space, and with Persian or Latin digits. The search in Pooya Workshop puts the query and the text into one form before it compares them. It also matches the start of a word, so a few letters are enough. Typed six different ways, the Persian word for coffee bar finds the same entries every time. Results are ranked by where the match is: the title first, then the category, the materials and the description. It is a small function made for this site, with no search library or service behind it.

## How Pooya Workshop stores content and builds pages
Pooya Workshop is a small site that one person updates, so all of its content lives in a single JSON file and there is no database to look after. On the live site, that file and the uploaded photos are kept in Vercel Blob, which is Vercel's file storage. Public pages are built in advance. After a save, each page is built again the next time someone opens it, and every other visit gets a finished page. The code ships with starter content of 23 entries in four categories. After the first save in the admin panel, the site uses its own saved copy.

## Pooya Workshop tech stack and tests
Pooya Workshop uses Next.js 16, React 19, TypeScript and Tailwind CSS 4, with sharp for image processing, PhotoSwipe for full-screen photos and Vercel Blob for storage. It runs on Vercel. Two Playwright scripts test it in a real browser. One goes through all three sections of the admin panel in 17 steps, from signing in to signing out. The other makes 10 checks of the public pages, such as the phone menu, the photo viewer and the filters. Both passed on a production build in December 2026. They are started by hand, and they don't cover the search or the photo framing tool. There are no unit tests, and no test runs automatically when the code changes.

## What Pooya Workshop doesn't do
Pooya Workshop is a portfolio, so it has no prices, no online orders and no customer accounts. It is made for a single editor, with no separate users or roles, and if two people save at the same time, the later save wins. The public site is in Persian only. Its browser tests are started by hand, and they leave out the search and the photo framing.
