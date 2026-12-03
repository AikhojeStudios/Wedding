"""Page copy for the SEO pages: town-page additions, the Elizabeth City page, the service pages
(wedding films, elopements, film photography) and the journal posts.

Rules this copy follows (from the December 2026 SEO audit, approved by Aigbokhai):
  * No prices, no regional or zone pricing, nothing that implies prices differ by town.
  * Homepage stays generic. Town names live on town pages, service pages and posts only.
  * No invented venues, reviews or facts. Package details come from the studio's own collection list.
  * Photographs are never presented as made in a named town.
"""

# ---------------------------------------------------------------------------------------------
# Additions to the six existing town pages (merged into AREAS by build-site.py)
# ---------------------------------------------------------------------------------------------

AREA_EXTRA = {
    "outer-banks-wedding-photographer": {
        "title": "Outer Banks Wedding Photographer & Videographer | Aikhoje Studios",
        "desc": "Outer Banks wedding photography, videography and film by Aikhoje Studios. Beach ceremonies and elopements from Corolla to Hatteras. Since 2015.",
        "h1_em": "Photographer &amp; Videographer",
        "intro_add": "I am a wedding photographer and wedding videographer, and photo and film come from one team, so your gallery and your wedding film share one plan and one look.",
        "film_h": "Wedding photography and videography on the Outer Banks.",
        "film_p": [
            "Most Outer Banks couples I talk with want both: photographs to hang on the wall and a film that holds the sound of the waves, the vows and the toasts. I plan the two together, so the camera crews never get in each other's way and the day still feels calm.",
            "Wedding films range from a short elopement film to a full-day film with complete ceremony and toast edits, and I use wireless microphones so vows on a windy beach still come through clearly. I also shoot Super 8 and 16mm motion film for couples who want something with real grain and warmth.",
        ],
        "faq": [
            ("Are you an Outer Banks wedding videographer as well as a photographer?",
             "Yes. I photograph and film weddings, and photo and film come from one team. Couples can book photography, a wedding film, or both together, and Super 8 or 16mm motion film can be added."),
            ("Do you photograph Outer Banks elopements?",
             "Yes. Elopements and micro-weddings are some of my favorite days to photograph: up to four hours of coverage for up to 30 guests, with a short film available as an add-on. See my elopement page for more."),
            ("Will the wind ruin our ceremony audio?",
             "Not if we plan for it. I use wireless microphones for the vows, and I place cameras so the ocean is part of the sound rather than all of it."),
        ],
    },
    "virginia-beach-wedding-photographer": {
        "title": "Virginia Beach Wedding Photographer & Film | Aikhoje Studios",
        "desc": "Virginia Beach and Hampton Roads wedding photography, videography and film. Oceanfront, Norfolk and military weddings. Since 2015.",
        "intro_lead": "As a Hampton Roads wedding photographer and wedding videographer, I cover the oceanfront, the bay and the cities around them. ",
        "film_h": "Wedding videography across Hampton Roads.",
        "film_p": [
            "Photo and film come from one team, so your Hampton Roads wedding film and your gallery are planned together, on one timeline. That matters on days with a lot of moving parts, like a ceremony in one city and a reception in another.",
            "Wedding films can be as short as an elopement film or as full as a day-long film with complete ceremony and toast edits. For military weddings, I make sure the saber arch, the uniforms and the family moments are covered on camera as well as in photographs.",
        ],
        "faq": [
            ("Do you film weddings in Virginia Beach and Hampton Roads?",
             "Yes. I am a wedding photographer and wedding videographer, and I can cover photography, film, or both across Virginia Beach, Norfolk, Chesapeake, Suffolk and Hampton."),
            ("Do you photograph military weddings?",
             "Yes. I plan around tight schedules and short-notice travel, and I make sure traditions like the saber arch are covered."),
            ("Can we take portraits at the oceanfront and somewhere in the city?",
             "Yes. Getting ready downtown and portraits on the sand pair well here. I build the drive time into your timeline so nothing feels rushed."),
        ],
    },
    "williamsburg-wedding-photographer": {
        "desc": "Williamsburg, Virginia wedding photography, videography and film by Aikhoje Studios. Colonial streets, historic estates and the James River. Since 2015.",
        "intro_add": "Wedding videography is part of what I do too, so your Williamsburg wedding film and your photographs can come from one team.",
        "film_h": "Williamsburg wedding films.",
        "film_p": [
            "Historic settings reward patience. On film, the slower pace of a Williamsburg wedding (a walk down a brick path, a toast under old trees) has room to breathe. I plan the wedding film and the photographs together so both have the time they need.",
            "Films range from a short highlight film to full ceremony and toast edits, and Super 8 or 16mm motion film suits the setting especially well.",
        ],
        "faq": [
            ("Do you offer wedding videography in Williamsburg?",
             "Yes. Photo and film come from one team, and you can book either one or both together."),
            ("Can you cover our whole wedding weekend?",
             "Yes. Rehearsal coverage is available, and I can also cover welcome dinners and farewell brunches alongside the wedding day."),
            ("When is the best time of year for a Williamsburg wedding?",
             "October and early November bring warm color and mild evenings, with spring a close second. Fall dates tend to book early."),
        ],
    },
    "richmond-wedding-photographer": {
        "desc": "Richmond, Virginia wedding photography, videography and film by Aikhoje Studios. Historic hotels, gardens, warehouses and the James River. Since 2015.",
        "intro_add": "I also offer wedding videography, so Richmond couples can have their photographs and their wedding film from one team.",
        "film_h": "Richmond wedding videography.",
        "film_p": [
            "Richmond venues give a wedding film a lot to work with: grand staircases, brick and steel, gardens in bloom. I plan the film and the photographs together so the coverage feels like one story, not two crews working around each other.",
            "Choose a highlight film, full ceremony and toast edits, or add Super 8 or 16mm motion film for a reel with real texture.",
        ],
        "faq": [
            ("Do you film weddings in Richmond?",
             "Yes. I am a wedding photographer and wedding videographer, and photo and film can be booked separately or together."),
            ("Have you photographed weddings that blend cultures and traditions?",
             "Yes. I have photographed South Asian ceremonies, church weddings and intimate elopements, and I plan coverage around each tradition in your day."),
            ("Our reception is indoors. Will the photos still look natural?",
             "Yes. I bring lighting for receptions so evening coverage stays clean and true to color."),
        ],
    },
    "raleigh-durham-wedding-photographer": {
        "desc": "Raleigh, Durham and Chapel Hill wedding photography, videography and film by Aikhoje Studios. Gardens, chapels, warehouses and farm venues. Since 2015.",
        "intro_add": "Wedding videography is part of it too: photo and film come from one team, on one timeline.",
        "film_h": "Wedding films in the Triangle.",
        "film_p": [
            "From a chapel ceremony to a warehouse reception, a wedding film keeps the parts of the day photographs cannot: the sound of the vows, the toasts, the room when the music starts. I plan the film and the photographs together so both are complete.",
            "Films range from a short highlight film to full ceremony and toast edits. Super 8 and 16mm motion film can be added for a keepsake reel.",
        ],
        "faq": [
            ("Do you offer wedding videography in Raleigh and Durham?",
             "Yes. I photograph and film weddings across Raleigh, Durham and Chapel Hill, and you can book either or both."),
            ("Do you offer engagement sessions?",
             "Yes. Engagement sessions run 60 to 90 minutes at a location of your choice, and they make great save-the-dates."),
            ("Should we worry about spring pollen?",
             "It is worth knowing about. Early spring pollen can be heavy in the Triangle, so for outdoor ceremonies in March and April it helps to have a plan for allergies and a shaded spot for portraits."),
        ],
    },
    "wilmington-wedding-photographer": {
        "desc": "Wilmington wedding photography and film by Aikhoje Studios. Downtown riverfront, live oak gardens, and Wrightsville, Carolina and Kure beaches. Since 2015.",
        "intro_add": "I also offer wedding videography, so your Wilmington photographs and your wedding film come from one team.",
        "film_h": "Wilmington wedding film and videography.",
        "film_p": [
            "Spanish moss moving in the breeze, waves on the beach, lights on the river after dark: Wilmington is a place that looks good in motion. I plan the wedding film and the photographs together so both have room for it.",
            "Films range from a short highlight film to complete ceremony and toast edits, and I use wireless microphones so outdoor vows come through clearly.",
        ],
        "faq": [
            ("Are you a Wilmington wedding videographer too?",
             "Yes. Photo and film come from one team, and you can book photography, a wedding film, or both."),
            ("What happens if a storm threatens our outdoor ceremony?",
             "Late summer and early fall carry some storm risk on the coast, so I always talk through a backup plan with you and your venue well before the day."),
            ("Can we have beach portraits as well as a downtown celebration?",
             "Yes. Wrightsville, Carolina and Kure beaches are all close to town. Each beach town sets its own rules for ceremonies, so check before planning one on the sand."),
        ],
    },
}

# ---------------------------------------------------------------------------------------------
# Elizabeth City (a town page with the same template, but never listed on the homepage)
# ---------------------------------------------------------------------------------------------

ELIZABETH_CITY = {
    "slug": "elizabeth-city-wedding-photographer",
    "name": "Elizabeth City",
    "region": "Elizabeth City, North Carolina",
    "home": False,
    "title": "Elizabeth City Wedding Photographer & Film | Aikhoje Studios",
    "desc": "Wedding photography and film by Aikhoje Studios, recently moved to Elizabeth City / coastal NC. Editorial and documentary coverage. In business since 2015.",
    "hero": "dscf0486",
    "hero_sub": "Wedding photography and film from a photographer who recently moved to Elizabeth City / coastal NC.",
    "intro_h": "A new home<br>on the water.",
    "intro": [
        "I recently moved to Elizabeth City / coastal NC, and I am glad to be photographing and filming weddings here. After more than ten years behind the camera, mostly along the East Coast, it feels good to work close to home: on the Pasquotank River, near the Albemarle Sound, and within easy reach of the Outer Banks and Hampton Roads.",
        "I am an Elizabeth City wedding photographer and wedding videographer, and photo and film come from one team. My approach is editorial and documentary: I guide portraits when you want direction, then step back so the real moments get their space. Couples tell me I am calm on the day, and that is simply who I am.",
    ],
    "intro_img": "7",
    "notes_h": "Planning an Elizabeth City wedding.",
    "notes_copy": "A few things I talk through with couples marrying in and around Elizabeth City.",
    "notes": [
        ("Close to everything", "Elizabeth City sits about an hour from the Outer Banks and from Virginia Beach, so a ceremony in town and portraits on the beach, or a celebration in Hampton Roads, are all within reach."),
        ("Water and light", "With the river and the sound so close, golden hour often happens over the water. I plan portrait time around sunset for your date so the light does the work."),
        ("Every size of wedding", "Courthouse weddings, backyard ceremonies, elopements and full celebrations all get the same care. Collections range from one hour of coverage to a full day."),
        ("Your venue, your plan", "Tell me where you are getting married. If your venue is new to me, we will talk through the light, the layout and the timeline well before the day."),
    ],
    "film_h": "Elizabeth City wedding photography and videography.",
    "film_p": [
        "Many couples want photographs and a film, and booking both from one team keeps the day simple: one plan, one timeline, one look. Wedding films range from a short elopement film to a full-day film with complete ceremony and toast edits, and I use wireless microphones so your vows come through clearly.",
        "I also shoot real film. I photograph on 35mm and medium format and develop it in my own lab, and I offer Super 8 and 16mm motion film for a keepsake reel with real grain.",
    ],
    "faq": [
        ("Are you based in Elizabeth City?",
         "I recently moved to Elizabeth City / coastal NC. I photograph and film weddings here, across northeastern North Carolina, on the Outer Banks and in Hampton Roads, and I am available worldwide."),
        ("Do you offer wedding videography in Elizabeth City?",
         "Yes. I am a wedding photographer and wedding videographer, and you can book photography, a wedding film, or both together."),
        ("Do you photograph courthouse weddings and elopements?",
         "Yes. A courthouse wedding collection covers one hour, and the elopement and micro-wedding collection covers up to four hours for up to 30 guests."),
        ("How soon will we see our photos?",
         "Your fully edited gallery and film are delivered within four weeks, and often sooner, in an online gallery you can share with family, with a print release."),
    ],
    "gallery": ["8", "aw-146", "196", "dscf0604", "0-1", "film-hands-color", "dscf0031", "untitled-32", "dscf0614-2", "311", "film-under-veil", "4"],
}

# ---------------------------------------------------------------------------------------------
# Service pages
# ---------------------------------------------------------------------------------------------

SERVICES = [
    {
        "slug": "wedding-videographer",
        "nav": "Wedding films",
        "name": "Wedding Videographer",
        "title": "Wedding Videographer, Coastal NC & Outer Banks | Aikhoje Studios",
        "desc": "Wedding videography and wedding films by Aikhoje Studios: highlight films, full ceremony and toast edits, Super 8 and 16mm. Coastal NC and worldwide.",
        "h1": "Wedding Videographer <em>&amp; Wedding Films</em>",
        "hero": "film-under-veil",
        "hero_sub": "Highlight films, full ceremony and toast edits, and real Super 8 and 16mm, from the same team that takes your photographs.",
        "service_type": "Wedding videography",
        "videos": True,
        "sections": [
            ("Your day, <em>in motion.</em>", [
                "A photograph keeps a moment. A film keeps the way it sounded: the shake in a voice during the vows, the room laughing at a toast, the music when you walk back down the aisle. I am a wedding videographer as well as a wedding photographer, and photo and film come from one team, so your film and your gallery share one plan, one timeline and one look.",
                "My approach to film is the same as my approach to photography: editorial and documentary. I guide a few moments when it helps, then step back and let the day unfold. Couples almost always mention how calm I am. That calm shows up on camera.",
            ]),
            ("What a wedding film <em>can include.</em>", [
                "Every collection is built around the size and shape of your day. Here is what each film collection includes:",
                "<b>Elopement and micro-wedding film.</b> One videographer, up to four hours, up to 30 guests, a 2 to 3 minute highlight film, a full ceremony edit, and wireless microphones for your vows.",
                "<b>Signature film.</b> One videographer for a full eight-hour day, a 4 to 6 minute highlight film, a full ceremony edit, a full toasts and speeches edit, and wireless microphones with a backup audio recorder.",
                "<b>Two-shooter film.</b> Two videographers for eight hours, a 5 to 7 minute highlight film, a 60-second social teaser, a multi-camera ceremony edit, and a full toasts and speeches edit.",
                "<b>Photo and video together.</b> Two shooters, one for photographs and one for film, for eight hours, with a fully edited gallery and a 3 to 5 minute highlight film.",
                "Full ceremony and full toasts films can also be added on their own, and every collection can be tailored.",
            ]),
            ("Super 8 <em>and 16mm.</em>", [
                "Alongside digital video I shoot real motion film: Super 8 and 16mm on Kodak stock, edited into a cinematic keepsake reel. Film has a grain, a color and a softness that digital cannot copy. It is a beautiful complement to a modern highlight film, or a reel all on its own.",
            ]),
            ("Sound <em>you can hear.</em>", [
                "On the coast there is almost always wind. I use wireless microphones for the vows and keep a backup recorder running on full-day films, so the words you say to each other are not lost to the ocean or a passing boat.",
            ]),
            ("Where <em>I film.</em>", [
                "I recently moved to Elizabeth City / coastal NC and film weddings across the region: the Outer Banks, Virginia Beach and Hampton Roads, Williamsburg, Richmond, Raleigh-Durham and Wilmington. I am available worldwide.",
            ]),
        ],
        "links": ["elizabeth-city-wedding-photographer", "outer-banks-wedding-photographer", "virginia-beach-wedding-photographer", "wilmington-wedding-photographer"],
        "gallery": ["dscf0604", "wedding-380", "118", "dscf0614-2", "film-beach-couple", "film-couple-mountains"],
        "faq": [
            ("Can we book a wedding film without photography?",
             "Yes. Film collections can be booked on their own, and photography can be added later if you decide you want both."),
            ("How long is a wedding highlight film?",
             "It depends on the collection: 2 to 3 minutes for an elopement film, 3 to 5 minutes with Photo and Video, 4 to 6 minutes for the Signature film, and 5 to 7 minutes for the two-shooter film."),
            ("Do you film the full ceremony and the toasts?",
             "Yes. Full ceremony and toasts edits are included in the Signature and two-shooter films, and they can be added to other collections."),
            ("When will we receive our film?",
             "Your fully edited gallery and film are delivered within four weeks, and often sooner."),
        ],
    },
    {
        "slug": "elopement-photographer",
        "nav": "Elopements",
        "name": "Elopement Photographer",
        "title": "Elopement Photographer, Outer Banks & NC | Aikhoje Studios",
        "desc": "Elopement, micro-wedding and courthouse wedding photography and film by Aikhoje Studios. Outer Banks, coastal North Carolina and worldwide.",
        "h1": "Elopement <em>Photographer</em>",
        "hero": "dscf0559",
        "hero_sub": "Elopements, micro-weddings and courthouse weddings, photographed and filmed with the same care as a full celebration.",
        "service_type": "Elopement photography",
        "sections": [
            ("Small day, <em>whole story.</em>", [
                "An elopement is not a smaller version of a wedding. It is its own kind of day: quieter, more personal, and often more honest. I love photographing them. With fewer people and less schedule, there is room for the moments that make a day yours.",
                "My approach is editorial and documentary. I help with a few portraits when you want direction, then step back. Couples tell me I am calm, and on an elopement, calm is everything.",
            ]),
            ("How elopements <em>work with me.</em>", [
                "<b>Elopement and micro-wedding.</b> Up to four hours of coverage for up to 30 guests, a fully edited gallery, and an online gallery with a print release. Enough time for getting ready, the ceremony, portraits and a toast or a dinner afterward.",
                "<b>Courthouse wedding.</b> One hour of coverage: the ceremony, the signatures, portraits on the steps, and a fully edited gallery.",
                "<b>Add a film.</b> An elopement film adds a videographer and a 2 to 3 minute film, with a full ceremony edit and wireless microphones for your vows.",
                "<b>Add real film.</b> 35mm and medium format, developed in my own lab, or Super 8 and 16mm motion film for a keepsake reel.",
            ]),
            ("Eloping on <em>the Outer Banks.</em>", [
                "The Outer Banks are a natural place to elope. The ocean faces east, so sunset light is softest on the sound side, and many couples hold the ceremony on the beach and take portraits by the sound at golden hour. There is almost always a breeze off the water, which looks beautiful in a veil when you plan for it.",
                "Each Outer Banks town sets its own rules for beach ceremonies, so check with the town or your rental company early. I am happy to help you think through timing and light.",
            ]),
            ("Anywhere <em>you go.</em>", [
                "I recently moved to Elizabeth City / coastal NC and photograph elopements across the Carolina and Virginia coast. I am available worldwide, so if you are dreaming of mountains, woods or a city courthouse instead, tell me where.",
            ]),
        ],
        "links": ["outer-banks-wedding-photographer", "elizabeth-city-wedding-photographer", "wilmington-wedding-photographer", "virginia-beach-wedding-photographer"],
        "gallery": ["film-mountain-overlook", "aw-146", "20191019-dscf0491", "dscf0552-2", "36", "film-under-veil"],
        "faq": [
            ("How many guests can we have at an elopement?",
             "The elopement and micro-wedding collection is designed for up to 30 guests. For a larger day, a full-day collection is a better fit."),
            ("How much time do we need?",
             "Up to four hours covers most elopements comfortably. A courthouse wedding is covered in one hour."),
            ("Can we add video to our elopement?",
             "Yes. An elopement film adds a videographer, a 2 to 3 minute film, a full ceremony edit and wireless microphones for your vows."),
            ("Do you travel for elopements?",
             "Yes. I am based in coastal North Carolina and available worldwide. Tell me where you are thinking of going."),
        ],
    },
    {
        "slug": "film-wedding-photographer",
        "nav": "Film photography",
        "name": "Film Wedding Photographer",
        "title": "Film Wedding Photographer, North Carolina | Aikhoje Studios",
        "desc": "Wedding photography on real film: 35mm and medium format developed in-house, plus Super 8 and 16mm motion film. Aikhoje Studios, coastal NC.",
        "h1": "Film Wedding <em>Photographer</em>",
        "hero": "film-couple-steps",
        "hero_sub": "35mm and medium format, developed in my own lab, alongside digital coverage, plus Super 8 and 16mm motion film.",
        "service_type": "Film wedding photography",
        "sections": [
            ("Where it <em>started.</em>", [
                "My photography started on film, with a Canon AE-1 Program and photos of my friends and family. More than eleven years into photographing weddings, I still shoot real film, and I develop it in my own lab.",
                "Film's character cannot be replicated. The grain, the way it holds highlights, the color of skin in late light: it tells a story beautifully. And the slower process has made me a better artist. When every frame counts, you look harder.",
            ]),
            ("Film <em>alongside digital.</em>", [
                "Film photography is added alongside digital coverage, not instead of it. Digital gives you everything, in any light, with nothing missed. Film adds a set of one-of-a-kind originals with timeless grain and rich color. You get the safety of one and the soul of the other.",
                "I shoot 35mm and medium format. Medium format is wonderful for portraits and quiet moments; 35mm is quick and loose and perfect for candids.",
            ]),
            ("Super 8 <em>and 16mm.</em>", [
                "Film is not only for stills. I also shoot Super 8 and 16mm motion film on Kodak stock, edited into a cinematic keepsake reel. It pairs beautifully with a modern highlight film, or it can be the only film from your day.",
            ]),
            ("Is film <em>right for you?</em>", [
                "If you love photographs that feel like they came out of a family album, if you care about texture and color more than perfection, or if you simply want something no one else at your wedding has, film is worth adding. If you are not sure, ask me about it on a call and we can talk through what film would add to your day.",
            ]),
        ],
        "links": ["wedding-videographer", "elopement-photographer", "outer-banks-wedding-photographer", "elizabeth-city-wedding-photographer"],
        "gallery": ["vineyard-kiss-closeup", "film-beach-kiss-bw", "trix400_2017-08-22-0020", "film-hands-color", "film-mountain-overlook", "film-bride-bouquet"],
        "faq": [
            ("Will our whole wedding be on film?",
             "Film is added alongside digital coverage, so the whole day is covered on digital and a selection of moments is also captured on film."),
            ("What film formats do you shoot?",
             "35mm and medium format for stills, and Super 8 and 16mm for motion film."),
            ("Who develops the film?",
             "I develop it myself, in my own lab."),
            ("Can film be added to any collection?",
             "Yes. Film photography and Super 8 or 16mm motion film can be added to any collection."),
        ],
    },
]

# ---------------------------------------------------------------------------------------------
# Journal posts
# ---------------------------------------------------------------------------------------------

POSTS = [
    {
        "slug": "outer-banks-elopement-guide",
        "title": "An Outer Banks Elopement Guide",
        "seo_title": "Outer Banks Elopement Guide | Aikhoje Studios",
        "desc": "How to plan an Outer Banks elopement: sound side or ocean side, wind, beach ceremony rules, timing the light, and what to bring. From Aikhoje Studios.",
        "date": "2026-12-02",
        "hero": "film-beach-couple",
        "summary": "Sound side or ocean side, wind, beach rules and light: what I talk through with every couple eloping on the Outer Banks.",
        "body": [
            ("p", "The Outer Banks are one of the best places on the East Coast to elope. You get open beaches, quiet sound-side docks, dune paths and huge skies, all within a short drive. Here is what I talk through with every couple planning a small wedding here."),
            ("h2", "Sound side or ocean side"),
            ("p", "The ocean faces east. That means sunrise over the water on the beach side, and the softest sunset light on the sound side. A plan many couples love: hold the ceremony on the beach, then drive a few minutes across the island for portraits by the sound at golden hour. If you are early risers, a sunrise ceremony on the ocean side gives you warm light and an empty beach."),
            ("h2", "Plan for the wind"),
            ("p", "There is almost always a breeze off the water. It looks beautiful in a veil, in hair and in a long skirt, as long as you plan for it. Pin veils securely, choose florals that can take some movement, and bring a layer for the evening. If you are having your elopement filmed, ask about microphones: I use wireless mics for vows so your words are not lost to the wind."),
            ("h2", "Beach ceremony rules"),
            ("p", "Each Outer Banks town sets its own rules for ceremonies on the beach. Before you settle on a spot, check with the town, your rental company or your planner. It is a quick call, and it saves surprises on the day."),
            ("h2", "Timing the day"),
            ("p", "Elopements do not need a long timeline, but they do need the right one. I usually work backward from sunset: portraits in the last hour of light, the ceremony before that, and getting ready before that. Up to four hours is enough for most elopements to feel unhurried, with time for a toast or a dinner afterward."),
            ("h2", "Beach-house elopements"),
            ("p", "Rental homes are an Outer Banks tradition, and they make wonderful elopement bases. You can get ready, say your vows on the deck or the beach path, and celebrate in one place. It leaves more time for portraits and less time in the car."),
            ("h2", "What to bring"),
            ("ul", [
                "Shoes you can walk in on sand, plus the ones you want in photos",
                "A layer for after sunset, even in summer",
                "Bobby pins, a lint roller and tissues",
                "Your vows, written down, even if you know them by heart",
                "Something to toast with afterward",
            ]),
            ("h2", "Photographs, film, or both"),
            ("p", "An elopement is a small day, but it is still your wedding. Many couples add a short film so they can hear their vows again years from now. If you love texture and grain, real film (35mm, medium format, or Super 8 and 16mm motion film) is a beautiful addition."),
            ("p", "If you are planning an Outer Banks elopement, I would love to hear about it. Tell me your date and the kind of day you are imagining, and I will reply within 24 hours."),
        ],
        "links": [("elopement-photographer", "Elopement photography"), ("outer-banks-wedding-photographer", "Outer Banks wedding photographer & videographer"), ("wedding-videographer", "Wedding films")],
    },
    {
        "slug": "choosing-a-wedding-videographer-coastal-nc",
        "title": "How to Choose a Wedding Videographer in Coastal NC",
        "seo_title": "How to Choose a Wedding Videographer in Coastal NC",
        "desc": "What to look for in a coastal North Carolina wedding videographer: full films, audio in the wind, film length, photo and video from one team, and timing.",
        "date": "2026-12-02",
        "hero": "dscf0604",
        "summary": "Watch full films, ask about audio, know what you are getting, and decide whether you want photo and video from one team.",
        "body": [
            ("p", "Choosing a wedding videographer is harder than choosing a photographer. A gallery shows you everything at a glance; a film asks you to sit and watch. Here is how I would choose, as someone who does both."),
            ("h2", "Watch full films, not just reels"),
            ("p", "A sixty-second reel shows you the best ten seconds of several weddings. Ask to see a complete highlight film from one wedding, and if you care about the ceremony, a full ceremony edit too. You want to see how the story holds together from start to finish."),
            ("h2", "Ask about audio"),
            ("p", "On the coast, wind is the enemy of good sound. Ask how your vows and toasts will be recorded. I use wireless microphones for vows, and on full-day films a backup audio recorder, so the words still come through when the ocean is loud."),
            ("h2", "Know what you are getting"),
            ("p", "Wedding films come in many shapes. Ask how long the highlight film will be, whether the full ceremony and toasts are edited in full, and whether there is a short teaser for social media. For reference, my films run from a 2 to 3 minute elopement film to a 5 to 7 minute two-shooter film, with full ceremony and toast edits on the larger collections."),
            ("h2", "Photo and video from one team"),
            ("p", "When your photographer and videographer are separate companies, they can end up competing for the same spot in the aisle. With photo and video from one team, the coverage is planned together: one timeline, one look, and two people who know where the other will be. It is not the only way to do it, but it makes the day calmer."),
            ("h2", "Think about style"),
            ("p", "Some films are cinematic and music-driven; some are documentary and lean on real sound. Neither is better. Decide which one feels like you, then look for a videographer whose work already looks that way, rather than asking someone to change their style for your day."),
            ("h2", "Consider real film"),
            ("p", "If you love the look of old home movies, ask whether your videographer shoots Super 8 or 16mm. Real motion film has a grain and warmth digital cannot copy, and a short reel is a beautiful companion to a modern highlight film."),
            ("h2", "Book at the right time"),
            ("p", "Most couples book 9 to 12 months ahead, and spring and fall Saturdays go first. If your date is sooner, ask anyway."),
            ("h2", "Trust how they make you feel"),
            ("p", "A videographer is with you for the most personal parts of your day. On a call, notice whether they listen, whether they are calm, and whether you would be comfortable with them in the room while you get ready. That matters as much as the reel."),
            ("p", "If you are planning a wedding on the North Carolina or Virginia coast and want to talk about a film, send me a note. I reply to every inquiry within 24 hours."),
        ],
        "links": [("wedding-videographer", "Wedding videography and films"), ("outer-banks-wedding-photographer", "Outer Banks wedding photographer & videographer"), ("elizabeth-city-wedding-photographer", "Elizabeth City wedding photographer")],
    },
    {
        "slug": "film-vs-digital-wedding-photography",
        "title": "Film vs. Digital Wedding Photography",
        "seo_title": "Film vs. Digital Wedding Photography | Aikhoje Studios",
        "desc": "Film or digital for your wedding photos? How 35mm and medium format compare with digital, why many couples choose both, and where Super 8 and 16mm fit.",
        "date": "2026-12-02",
        "hero": "vineyard-kiss-closeup",
        "summary": "What real film gives you that digital does not, what digital gives you that film cannot, and why I shoot both.",
        "body": [
            ("p", "I shoot weddings on digital and on real film, and I develop the film in my own lab. Couples often ask which is better. The honest answer is that they do different things, and the best wedding coverage often uses both."),
            ("h2", "What digital does well"),
            ("p", "Digital is fast, flexible and forgiving. It works in a dark reception hall and in harsh midday sun. It lets me shoot a lot without worrying about the cost of every frame, so nothing important is missed: not the ring exchange, not your grandmother's face during the first dance. Every wedding I photograph is covered on digital."),
            ("h2", "What film does well"),
            ("p", "Film has a character that cannot be replicated. The grain is organic, highlights roll off softly, and skin tones in late light look warm and natural. Film frames feel like they belong in a family album, because that is what they are made of."),
            ("p", "Film also changes how I work. With a limited number of frames on a roll, I slow down and look harder. That slower process has made me a better artist, and it often produces the quietest, most honest photographs of the day."),
            ("h2", "35mm and medium format"),
            ("p", "35mm is quick and loose, perfect for candids and movement. Medium format is slower and larger, with a depth and smoothness that suits portraits and still moments. I shoot both, depending on the moment."),
            ("h2", "Why most couples choose both"),
            ("p", "Adding film alongside digital gives you the safety of complete digital coverage and a set of one-of-a-kind film originals. You do not have to choose between reliability and character."),
            ("h2", "What about motion film?"),
            ("p", "The same idea applies to video. A modern highlight film tells your story clearly, with sound. Super 8 and 16mm motion film add a reel with real grain and warmth, like a home movie from another decade. Many couples love having both."),
            ("h2", "Is film right for you?"),
            ("p", "If you love texture, color and a timeless feel, if you are drawn to photographs that look like your parents' wedding album, or if you just want something no one else at your wedding has, film is worth adding. Ask to see full sets of film frames from a real day before you decide."),
            ("p", "If you would like to talk about adding film to your wedding, send me a note. I reply to every inquiry within 24 hours."),
        ],
        "links": [("film-wedding-photographer", "Film wedding photography"), ("wedding-videographer", "Wedding films, Super 8 and 16mm"), ("gallery/", "The gallery")],
    },
]

# ---------------------------------------------------------------------------------------------
# Main services page (/services/). Starting prices are shown ONLY for elopement photo, elopement film and courthouse (Fu, Dec 2026); everything else is listed without a price.
# One universal price list (the lowest price of each collection in the Contract Builder's price book).
# Prices appear on this page only: not on town pages, not in structured data, not in Google Business Profile.
# ---------------------------------------------------------------------------------------------

PRICING = [
    ("Photography", "photo", [
        ("Elopement & Micro-Wedding", 1200, "One photographer · Up to four hours of coverage · Up to 30 guests · Fully edited gallery · Online gallery and print release", "elopement-photographer"),
        ("Courthouse Wedding", 700, "One photographer · One hour of coverage · Fully edited gallery · Online gallery and print release", "elopement-photographer"),
        ("Signature Photo", None, "One lead photographer · Full-day coverage (8 hours) · Fully edited gallery · Online gallery and print release", None),
        ("Two-Shooter Photo", None, "Two photographers · Eight hours of coverage · Fully edited gallery · Online gallery and print release", None),
    ]),
    ("Wedding Films", "film", [
        ("Elopement & Micro-Wedding Film", 1200, "One videographer · Up to four hours of coverage · Up to 30 guests · 2–3 minute highlight film · Full ceremony edit · Wireless microphones for vows", "wedding-videographer"),
        ("Signature Film", None, "One videographer · Full-day coverage (8 hours) · 4–6 minute highlight film · Full ceremony edit · Full toasts and speeches edit · Wireless microphones and backup audio recorder", "wedding-videographer"),
        ("Two-Shooter Film", None, "Two videographers · Eight hours of coverage · 5–7 minute highlight film · 60-second social teaser · Multi-camera ceremony edit · Full toasts and speeches edit", "wedding-videographer"),
    ]),
    ("Photo + Video", "both", [
        ("Photo + Video", None, "Two shooters, one for photographs and one for film · Eight hours of coverage · Fully edited gallery · 3–5 minute highlight film · Online gallery and print release", "wedding-videographer"),
    ]),
]

ADDONS = [
    ("Film photography (35mm / medium format)", None, "film-wedding-photographer"),
    ("Super 8 / 16mm motion film", None, "film-wedding-photographer"),
    ("Portrait Experience", None, None),
    ("Engagement session (60–90 minutes)", None, None),
    ("Rehearsal coverage (two hours)", None, None),
    ("Second photographer", None, None),
    ("Full ceremony film", None, None),
    ("Full toasts film", None, None),
    ("Additional coverage hour", None, None),
]
