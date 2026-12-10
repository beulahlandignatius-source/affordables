# Website import
- [x] Import every discovered linked public page from the source website (43 paths).
- [x] Restore unfinished phone menus and Search/Help popup openings; repair Login/Register and password visibility.
- [x] Check final targeted pages on desktop and phone and record remaining limitations.
- [ ] Restore source-dependent account, order, payment, review and camera flows. Blocker: importing public pages does not transfer source services or private records; no connection details supplied.
- [ ] Establish full interaction and visual parity. Remaining gaps and unverified controls are listed in `.site-import/observations/latest/remaining.md`.

# Premium redesign (prototype)
- [x] Phase 1: shared floating menu with search, announcement strip, footer, light look on every page.
- [x] Phase 2: homepage.
- [x] Phase 3: store and product pages.
- [x] Phase 4: all supporting pages (About, Contact, FAQ, Help, Reviews, Promotions, Resources and articles, Guides, policies, Order tracking, Cart, Virtual try-on, Sign in).

# Shop front page (marketplace look)
- [x] Rebuild only the shop front page like Alibaba/1688: old site blue, category rail, featured and hot-selling rows, no Previous/Next.
- [x] Replace every "test" name, label and picture with real-looking product names and photos, on the shop front and product pages.
- [ ] Promo code "TESTPROMO" (announcement strip, Promotions) and the `/products/test-product-*` web addresses still say "test". Waiting on the user: the real promo code, and whether to rename the addresses.

# Home page and shop front as a new shop (2026-12-09)
- [x] Rebuild the home page after the uploaded reference picture (dark brand colours).
- [x] Shop front: colour-card slider in the top section, scroll-in animations, phone tab bar.
- [x] Home page colours: user confirmed the dark brand colours with gold.
- [x] Home top section in liquid glass, five swipeable people photos, star icons removed, half-screen product preview on tap (home and shop front).

# Customer shopping experience (from the uploaded brief, 2026-12-09)
- [x] Step 1: live cart — add from product pages and the product preview, slide-out cart, cart page, quantities, promo code, free-delivery progress (GH₵500), prescription badge.
- [x] Step 2: lens options on product pages (frame only or four lens types, prescription typed in / slip photo / sent later, frame size drawing), carried into the cart.
- [ ] Lens prices are samples (120 / 150 / 220 / 280). The user chose to keep the samples for now (2026-12-09) and swap in real prices later. The slip photo itself is only named in the cart; it gets sent with the order once checkout exists (Step 3).
- [x] Step 3: checkout (your details, delivery with GhanaPost GPS or branch pickup, payment choice), saved orders that can be tracked, confirmation page and printable invoice.
- [ ] Payments are not collected yet: mobile money, card and bank transfer orders are saved as unpaid with a "we will send a payment request / link / bank details" message. Needs a payment provider (e.g. Paystack) and the shop's bank details from the user.
- [ ] Delivery fees are samples (Greater Accra 20, Ashanti 30, elsewhere 40), kept by the user's choice until real fees are given. Branch names (Osu, East Legon, Kumasi) come from the brief, without street addresses.
- [ ] No staff page yet for seeing placed orders or moving their status; no order emails are sent.
- [x] Step 4a: product code lookup page (`/sku-lookup`), linked from the shop shortcuts, footer and search.
- [x] Step 4b: shop filter panel behind one Filter button (sort, price, colour, frame shape, gender, material) — the user chose this on 2026-12-09, replacing the earlier "no filters" decision.
- [ ] Filter choices are thin (one shape, one gender, one material) because few products list those details. Waiting on the user: shape, gender and material for the other frames.
- [ ] Branch stock on the code lookup: left out until the user answers (sample numbers or none).
- [x] Step 5: account area with Google/Lovable/email sign-in, profile, owned orders, addresses, wishlist and notification preferences.

# Visual refinement (2026-12-09)
- [x] Liquid glass on menus, panels, pop-ups and small controls; blue line-pattern banner and dot pattern removed; star and sparkle icons removed site-wide.
- [x] Home page, shop front, product tiles and product pages refined, with page, gallery and feedback motion.
- [x] Every product now has five photos (two angles, worn by a person, two more colours) and three colours to choose on tiles, the preview and the product page. The extra photos and colours are made up for the prototype. Waiting on the user: the real photos and real colour ranges.

# App on phones (2026-12-09)
- [x] Installable web app: app name, icons, home-screen install card, offline support on the published site.
- [ ] Android / iOS store apps (Capacitor wrapper): cannot be built inside this project; the installable web app covers the home-screen icon for now.

# Customer accounts (2026-12-09)
- [x] Add Google sign-in in a Lovable-inspired dark sign-in screen, with existing email sign-in connected and confirmation/reset flows.
- [x] Account overview, order progress/details, saved addresses, wishlist, profile, preferences and sign-out.
- [x] Signed-in checkout links orders to the verified customer and offers saved-address selection.
- [ ] Full uploaded account brief: standalone order detail/invoice pages with VAT/QR, avatar uploads, live message delivery and full personal-data purge are not implemented; VAT/retention rules and messaging provider details are not supplied.

# Home page campaign (2026-12-09)
- [x] Home page only: three-scene campaign film at the top (frame parts assemble, the case, a woman and a man wearing the frames) with scene and pause buttons; Shop by collection, Featured eyewear, campaign portraits, Everyday eyewear; best sellers, offers and promises kept.
- [ ] The film and all campaign photos are AI-made stand-ins (the film uses the Aspen Signature and Gavyn Sunnies product photos as reference). Waiting on the user: real campaign footage and photos, if they have them.
- [ ] "Women's Eyewear", "Men's Eyewear" and "Accessories" open the whole shop: products are not labelled for women or men and there are no accessory products yet. Waiting on the user: which frames are women's / men's, and any accessories to sell.
- [x] Home page: New Arrivals row, Virtual Try-On section and Guides section added back. New Arrivals shows the catalog's last entries (no real arrival dates yet); the try-on photo is the AI stand-in from the film.
- [x] Home page: collection, everyday, try-on photos and the film's "Worn" scene now use the user's uploaded photos (cut from screenshots, so low resolution; they are other brands' pictures and need permission or replacing before going live). Film always auto-plays.

# About, Resources, guides, theme switch (2026-12-09)
- [x] About and Resources pages redone after the uploaded "Trexlens" reference, in brand colours, with photos from the brand's Instagram.
- [x] Eight real articles and eight new eyewear guides; old test article addresses redirect.
- [x] Light/dark theme switch with an animated reveal; social links (Instagram x2, Threads, WhatsApp) in the footer and on About/Resources/Promotions.
- [ ] Instagram photos are small (taken from the public page). Waiting on the user: original photo files.
- [ ] Contact page and footer still show the imported phone/e-mail (+233 30 000 0001, hello@affordablesgh.com) and checkout lists Osu/East Legon/Kumasi branches, while Instagram shows WhatsApp 055 857 9417 / 059 707 1689, affordablesgh@yahoo.com and one shop in Madina. Waiting on the user: which details are right.

# Order journey, Promotions, Find by code (2026-12-09)
- [x] Order journey animated further (turning ring and changing icon for the current step, streaks behind the truck, connecting line that fills, arrival pin).
- [x] Promotions page redesigned after the second uploaded reference, brand colours and font kept.
- [x] Find by product code page restyled in the same manner.

# Hero motion, guides pictures, sky-blue light theme, socials (2026-12-09)
- [x] Hero: scene bar and numbered line removed; short label; headline then push-in with a product panel sliding up; first Worn photo removed.
- [x] Guides: pictures on the guides list and each guide; home Guides is one box with See more.
- [x] Light theme: sky blue with deep navy; contrast checked on 13 pages in both themes.
- [x] Social links restyled after the Enski community site (the name "Enski Dreamers Trybe" matched no project; "Enski Community" holds the Dreamers Trybe pages).
- [ ] Five guide pictures (prescription, PD ruler, care kit, account, e-mail) are generated still-lifes without people; the rest are the shop's Instagram photos. Waiting on the user: real photos if preferred.

# White boxes, account guide, shop banner (2026-12-09)
- [x] Light theme: boxes, panels and fields pure white on the sky-blue page (user confirmed).
- [x] "Using your account" guide rewritten short, covering only what the account does on this site.
- [x] Shop front: banner after the uploaded reference (group photo, bold two-line headline, Shop Now pill, three perks).
- [ ] The banner photo is one of the user's uploaded screenshots (another brand's picture, low resolution). Waiting on the user: their own group photo.


# Account connected to shopping (2026-12-09)
- [x] Sign-in returns to the page the shopper was on; account menu in the header; account home as a shopping page (orders by step, cart, saved frames, recently viewed, picks); heart on product tiles; buy again; animated journey inside each order; shop front greets signed-in customers.
- [x] Bottom tabs on phones (Home, Shop, Saved, Cart, Me) only when the app is installed (user's answer 2026-12-09). Checked by forcing the installed look; not tried on a real installed phone.
- [ ] The cart is saved on the device, not in the account, so it does not follow a customer to another phone or computer. Needs a decision from the user before building.
- [ ] Rest of the uploaded customer-app brief: cinematic packing animation per order step (case, carton, sealing), nine-step journey and cancelled orders (the shop has five steps today), search suggestions and recent searches, the five named categories, payment history, notifications inbox, splash screen. Not started.

# Hero portraits and wording (2026-12-09)
- [x] Four uploaded portraits follow the film in the home top section, each drifting and pushing in, fitted for phones; new headline "See clearly. Look unforgettable." with words over the picture on phones.
- [ ] The four portraits are pictures from other sources (one carried another person's handle, cropped out). Waiting on the user: permission to use them, or their own photos.

# Order journey pictures (2026-12-09)
- [x] The frame-making and case film moved from the home top section to the order journey (tracking page and each order in the account); home keeps the worn close-up and the portraits.
- [x] Drawn animations for the other steps: order slip, carton packed and sealed, dispatch rider on the road, parcel at the door; finished steps can be replayed.
- [ ] The doorstep (delivered) picture was not seen in a check: no delivered order exists to open.

# Four signature features (2026-12-09)
- [x] Flying add-to-cart on shop tiles, quick preview, product page, try-on, find-by-code and saved frames, with an "added" notice (pair, colour, quantity, price, keep shopping / view cart / checkout).
- [x] Scroll story on the home page: three chapters with layered movement and wipe transitions.
- [x] Camera try-on with face tracking, photo mode, worn-photo fallback, frame and colour switching, add to cart.
- [x] Product options: colour changes photo, price and the cart row (already in place; re-checked).
- [ ] Try-on covers the seven Aspen frames only; Aura, Lumen, Quavo and Gavyn have no see-through front drawing. Waiting on the user: front-view pictures of those frames on a transparent background.
- [ ] Try-on frames are drawings and other colours are painted onto them; real per-colour frame pictures or 3D models would look truer. Waiting on the user: those files.
- [ ] Not built from the brief: 360-degree views, 3D models, product hotspots, lens tint / finish choices (the shop has no such pictures or options), stock levels (products carry no stock numbers).
- [ ] Try-on was checked with a test camera feed in the sandbox, not on a real phone.


# Screen sizes and header polish (2026-12-09)
- [x] Saved heart with live count in the header from tablet width up.
- [x] Fixed sideways scrolling on `/store` and `/cart` at 320-375px; prices in summaries stay on one line; tablet banner perks no longer overlap.
- [x] Wider page containers from 1700px; checked Home, Shop, Product, Cart, Checkout, Tracking and Account at 320-1920px.

# Customer account as a shopping app (2026-12-10)
- [x] Account frame: greeting band, section list (side list on wide screens, round shortcuts on phones).
- [x] For you: offer code banner, order steps, category shortcuts, cart, saved, recently viewed, picks.
- [x] Orders with a step-by-step progress row, Track order / View details / Buy again.
- [x] New pages: My reviews (saved to the account), Payments, Help & support.
- [ ] Not built: a notifications feed and bell in the header (no notification data exists), an Accessories category (no such products), cancelled/confirmed order states (orders have five steps only), public display of customer reviews. Waiting on the user's decision and real data.
