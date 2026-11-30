# Daily Practice

*Tool in progress, built with the help of AI. Use at your own risk!*

An interactive tool for seeing how each Ashtanga and Vinyasa Krama posture affects the body (muscles and joints, organs, and the nervous system), with the source behind each effect, and for prescribing a time-boxed practice based on how you feel.

## Use it

Open `index.html` in a browser. No build step, no server, no network calls.

- **Explore:** pick a posture or a whole series to highlight what it works on front and back body figures. Tabs above the list switch between Ashtanga, Vinyasa Krama (including pranayama) and other material. Switch layers (Muscles & joints / Organs / Nervous system). Hover a region for notes; click a region to list every posture that works it.
- **Design:** describe an issue or goal in plain language (for example, "my quads are very sore and I feel wired, 1.5 hours"), choose an approach (Ashtanga or Vinyasa Krama), set your time and practice level, optionally end with pranayama, and get a sequence. It shows why each posture was chosen, what was left out and why, and the combined effect of the whole sequence on the body map.

## How the prescription works

Both approaches are rule-based and run offline. `js/recommend.js` parses the request and builds Ashtanga sequences; `js/vk.js` builds Vinyasa Krama sequences and the shared preparation, counterpose and pranayama logic.

### Ashtanga



1. **Parse** the text into body-region targets with a mode (*release* for tight or sore, *strengthen*, *protect* for pain or injury), plus states (calm, energise, focus, gentle, vigorous), themes (digestion, desk posture, running recovery, menstruation, pregnancy, blood pressure and headaches) and a time if one is mentioned.
2. **Exclude** postures whose contraindication tags match. For example, knee pain removes lotus variations and menstruation removes inversions.
3. **Build an Ashtanga-shaped sequence:** sun salutations, then fundamental standing postures, then the highest-scoring postures from your series, then the finishing sequence (full, medium or short depending on time), then rest. Postures stay in traditional series order. Leftover time lengthens holds on the most relevant postures to 10 breaths, then fills with neutral postures from the series, then extends rest.
4. With **no goal**, it gives a standard practice that goes through the series in order as far as time allows.

5. **Backbend preparation:** if a deep backbend is picked out of series order, or the session is under 75 minutes and ends in wheel, Vinyasa Krama preparation (cobra and Dvipada Pitham) is inserted before the first deep backbend, dropping lower-priority postures to make room.
6. **Pranayama (optional):** a short closing block before rest.

Timing assumptions (`AB.TIMING` in `js/postures.js`): 6 seconds per breath, 15 seconds per vinyasa, 4 seconds to set up each side.

### Shared behaviour

- **Body parts:** besides everyday words (hips, neck, lower back), the parser knows specific muscles, bones, joints and conditions: levator scapulae, scalenes, rhomboids, rotator cuff muscles, serratus, pec minor, erector spinae, quadratus lumborum, psoas and iliacus, piriformis, glute medius, TFL and IT band, adductors, the hamstring and quad heads, gastrocnemius and soleus, plantar fascia, knee ligaments and more. If a phrase asks for something ("pain", "tight", "open") but names no body part it knows, the result says so instead of silently ignoring it.
- **Pain** in a joint area (neck, shoulders, wrists, lower back, knees, hamstrings) leaves out postures that load it.
- **Time for your goals:** when you state goals, at least a quarter of the session is kept for them, by shortening sun salutations (to 3 × A and 1 × B), rest, and the finishing and standing sequences first. If press prep and pranayama still crowd them out, the result says how many minutes your goals got.
- **Every goal gets a turn:** postures are picked in turns from each goal group (hips, core, chest and shoulders, back, neck, legs) rather than by one overall score, so postures that touch many areas at once (usually deep backbends) don't take all the time.
- **Editing the sequence:** each row has a ✕ to remove it. The gap then offers *Fill with a suggestion* (the best fit for your goals and the freed time, avoiding postures that need their own preparation), *Choose a posture* (a searchable list of everything allowed at your level, plus the Vinyasa Krama postures), *Undo*, or *Leave the gap*. Removed postures aren't suggested again. Each row has two **＋** buttons: the upper one adds a posture above it, the lower one below it (suggested or chosen from the list). Rows can be **dragged** to reorder them: anywhere on the row with a mouse, by the ⠿ grip on touch screens, or with the arrow keys when the grip has focus. Dropping on the lower half of a row puts the posture below it in that row's section, so it can go at the end of an earlier section; rest always stays last. **Clicking a row** shows it on the body map and opens controls to change its breaths (and, in Vinyasa Krama, the rounds with the breath before the hold), the rounds of sun salutations, or the minutes of pranayama, press prep and rest.

### Vinyasa Krama

Based on Srivatsa Ramaswami's presentation of what he learned from Krishnamacharya over 33 years (*The Complete Book of Vinyasa Yoga*, 2005). Instead of a fixed series, it builds a practice for the day:

1. **On Your Feet** opening: Samasthiti, arm movements with the breath, side bends, half and full forward bends, half squat.
2. **Main postures** chosen by goal from the Vinyasa Krama sequences (the new postures plus the Ashtanga postures that also appear in his sequences). Each comes with its **preparation** before and **counterpose** after (`AB.CHAINS`): cobra, locust and Dvipada Pitham before deep backbends; Apanasana and Dvipada Pitham before shoulderstand, with cobra after; Chatushpada Pitham after seated forward bends; hip openers before lotus and leg-behind-head. Preparation is placed before the first posture of its kind, wherever it falls.
3. **Pranayama**, as in his "winding down": Kapalabhati (unless excluded), then slow ujjayi or alternate-nostril breathing with a ratio chosen for the goal (longer exhale to calm), and the locks when there is time. Breath holds and forceful breathing are left out for pregnancy, menstruation and high blood pressure.
4. **Rest.**

It is unhurried by design: about 10 seconds per breath (Ramaswami describes each movement as a 5–10 second inhale or exhale), each posture entered and left a few times with the breath before holding, and advanced (level 3) postures only when you ask for a vigorous practice at Advanced level. With no goal, it gives a balanced practice with one or two subroutines from most of the ten sequences.

## Data

`js/postures.js` holds 131 Ashtanga postures (plus the press-prep drills): the sun salutations, the standing sequence, the full Primary, Intermediate, Advanced A and Advanced B series, the finishing sequence, two modifications, and two optional extras (handstand and tic-tacs).

Advanced B follows the order in Matthew Sweeney's *Ashtanga Yoga As It Is*. Other teachers and eras teach it differently. Fourteen of its postures are sparsely documented, and their shape and effects are a best estimate; each is flagged in the app with "≈" and a note. Each effect is `[region, type, intensity 1–3, note]`. Each posture also has a nervous-system tone from −3 (calming) to +3 (stimulating) and contraindication tags.

`js/vinyasakrama.js` adds 20 Vinyasa Krama postures and 6 pranayama practices, defines Ramaswami's ten sequences (On Your Feet, Asymmetric Seated, Seated Posterior Stretch, On One Leg, Supine, Bow, Triangle, Inverted, Meditative, Lotus) and lists which Ashtanga postures also belong to each, following the chapters of his book via [Anthony Grim Hall's list of its subroutines](https://grimmly1997.blogspot.com/2012/12/lists-lists-and-more-lists-plus-tan.html). The descriptions are this app's own; instructions and photos are in the book.

`js/regions.js` defines the 29 body regions. `js/shapes.js` draws them inside the body outline by Adriana Danaila (`img/body_outline.svg`: back figure on the left, front on the right), with one or two soft, organic filled shapes per region (the heart is the [Iconoir](https://iconoir.com) heart icon, MIT licence). The shapes are written in the outline's own units, as offsets from the body's centre line, so they can be refitted if the outline changes. `js/bodymap.js` renders the diagram and colours each region by effect type.

### Illustrations

Every posture is drawn as a jointed figure generated from joint angles (`js/poses.js`, rendered by `js/figures.js`), with simple inverse kinematics so hands and feet can reach a target such as the toes or the floor. Sun salutations show a strip of key frames. They are stylised side views (a few are front views), meant to identify the shape rather than teach alignment. Open `gallery.html` to see all of them. To adjust a figure, edit its angles in `js/poses.js`.

### Links to Ronald Steiner (AYI)

Each posture's details panel and each row of a prescribed sequence link to Ronald Steiner's page for that posture on [AYI](https://ayi.info/en/ashtanga-yoga/practice-series), where his photos and full descriptions live. A member login is needed to open them. The app only links to his pages: it doesn't copy his photos or text, and it credits him beside every link and in the footer.

The addresses are in `js/ayi.js`, matched by hand from AYI's series listings on 2026-11-25. They cover 100 of the 131 postures. There are no AYI pages for Advanced B, the handstand extras, Balasana, the two modifications, or Tiryang Mukha Eka Pada Paschimottanasana. If a link breaks, AYI has probably moved the page; update its address in `js/ayi.js`.

### Press prep (Handstand Factory)

Design has an option to add Handstand Factory's free [Press Prep Training Session](https://handstandfactory.com/press-prep/session/): six drills for the press to handstand, done after the standing postures. It takes about 30 minutes with full rests. The app lists each drill's name and sets, reps and rest as given on that page; the summaries and body-map effects are this app's own. Descriptions, diagnostics and videos stay on their page, and each drill links to it. Drills that load a joint you ask to protect are left out, and the optional Press Lean is the first thing dropped when time is short. In Explore the drills are listed under "Press prep".

### Sources and evidence

Every effect in a posture's panel is tagged with how it is backed and numbered to a source list at the bottom of the panel. `js/sources.js` holds the sources and the rules that attach them.

How this was done, honestly: the effect notes were first written from general anatomy and from Ashtanga and Krishnamacharya-lineage teaching. Sources were matched to them afterwards (2026-11-28), and each effect is labelled by what actually backs it:

- **Studied:** a study measured this practice directly. Examples: sun salutation heart rate and muscle activity, shoulderstand and resting heart rate, headstand neck loading and eye pressure, and each pranayama.
- **Anatomy:** follows from which muscles and joints the shape loads or lengthens (OpenStax *Anatomy and Physiology 2e*, plus EMG and motion-lab studies showing yoga poses engage muscles).
- **Some evidence:** studies of yoga or slow breathing in general support it, but not for this posture. Examples: calming effects, lung function, heart rate during effortful postures.
- **Hypothesis:** a published model, such as the vagal stimulation account of slow breathing.
- **No study found:** reasoned from the effort, balance or position involved (for example "balance demands focus"). No source is cited because none was found.
- **Traditional:** a lineage teaching with no clinical study found. Examples: twists and the liver, shoulderstand and the thyroid, abdominal "massage". Jois's *Yoga Mala* or Ramaswami's book is cited as where such claims come from, not as checked claim by claim. The nearest real evidence is added where it exists (for example yoga for IBS, yoga for thyroid symptoms), and it is weak.

There are 42 sources: 33 PubMed-indexed studies and reviews (each checked on PubMed; links go to the PubMed record), 4 OpenStax chapters, and 5 books and writings by Jois, Ramaswami and Hall. Inversions and other higher-risk postures also show **safety** sources (eye pressure in head-down positions, headstand technique and neck loading, adverse-event reviews).

This is educational, not medical advice.

## Ideas

- Check Advanced B against a dated Mysore syllabus and fill in the sparsely documented postures.
- Use an LLM to parse free text for more nuanced goals, keeping the rule-based engine as the fallback.
- Save prescriptions and track how you felt afterwards.
- Refine the more complex illustrations (binds, leg-behind-head, lotus variations).
- Check each Vinyasa Krama posture and its counterposes against Ramaswami's book directly, and add more of his subroutines.
- Replace the general-evidence citations with posture-specific studies as they appear.
