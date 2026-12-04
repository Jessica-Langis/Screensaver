Lookout Screensaver — Design Doc
Dec 3, 2026 · @Jessica Langis
Concept
The screensaver is a living 360° world seen from a fire lookout in the Central Washington Cascades. A curious camera turns its head toward whatever is most interesting right now. It blends the Fire Lookout idea (the sky as a live instrument) with the Cutaway Hillside (seeing life underground), and later grows into travel.
It runs on real time, real sun and moon positions, real weather and the season. It uses no personal or family data. Its "logic" is the world's own rhythms and the camera's habits, which you learn over weeks of glancing up.
Design lineage: the layered scene engine, season-plus-weather rules and stable rare events come from the Wayfinder living scene spec. Everything about activities, pets and personal data is deliberately left out.
Viewing context
An 80" 16:9 TV is about 70" wide and 39" tall, viewed from 12 ft and mounted high on the wall. Everything is sized for a glance from the couch, not for close inspection.
Element
Target size
Why
Clock digits
8–10% of screen height (about 3–4")
Readable at a glance from 12 ft
Any other text
at least 3% of screen height
Smaller text turns to mush at distance
Animals and props
at least 4–5% of screen height
A realistically scaled deer would be a speck
Line work
bold, simple shapes; no hairlines
Fine detail is lost at distance
• Composition: horizon low, interest in the middle third. Viewers look up at a high-mounted screen, so the bottom edge is closest to eye level.
• Platform: a Windows PC, the scene as one HTML page, run as the screensaver through a tool such as Lively Wallpaper. Confirmed: Windows PC.
• Input: none. Any key or mouse movement ends a screensaver, so there is no tapping or interaction.
• Aspect: always wide, so there is no mobile or portrait layout.
World layout
The world is one connected place built around the fire lookout, with six views the camera can reach from it.
Compass directions match reality, so the sun rises in the east view and storms roll in from the west. The town and the trail are also the future travel destinations.
Camera and director
The camera is an observer with curiosity: a "director" scores every view each few minutes and turns toward the most interesting one. Over weeks it develops recognizable habits, which is the logic you discover.
The camera is a floating viewpoint: no railing or window frame in the foreground. This may be revisited later.
Moves
• Turn (pan): a slow sideways turn between compass views, 20–40 s with easing. Layers move at different speeds (far mountains slow, near trees fast), which sells the feeling of turning your head.
• Look down (tilt): the ground at the tower's base slices open into the cutaway.
• Look up (tilt): a full-sky view for stars, meteors and aurora.
• Look up, refined: the camera does not stare at the zenith. Every few minutes it drifts to a new composition (mostly overhead, often a lean toward a skyline of distant peaks and treetops, now and then a deeper lean) and eases a little toward anything interesting, then lets go. Occasional evergreen boughs frame the sky, birds land on them, and snow falls from them. Clouds are layered formations (a sheet running to the horizon, rounded cells, ragged scud) that follow the real weather and never clear an overcast sky; the sun breaks through only where the weather has broken cloud. Snow and rain stream down from the zenith toward the viewer. Rare sights are drawn from the existing event plan and stateless time slots: soaring eagles and hawks, ravens, flocks (geese in the migration months), airliners with contrails, satellites at twilight, a lunar halo, hot air balloons on calm clear mornings. The director sees flat overcast as not worth a look, is drawn to those sights, and stays longer for the rare ones. Eligibility (season, light, weather) lives in one registry, Up.REG, which also holds prepared-but-undrawn events (cranes, swallows, bats). Preview: ?view=up&tilt=68&head=20 and &moment=eagle|raven|hawk|geese|flock|aircraft|satellite|balloon|halo|sunbreak|perch|shed|branch.
• Dwell: 3–8 minutes per view. Anything faster is uncomfortable on an 80" screen.
What pulls the camera's attention
Trigger
Camera turns to
Notes
Sunrise (±30 min)
East
Highest priority in the morning
Sunset and golden hour
West
Highest priority in the evening
Storm or front approaching
West
Uses real wind direction and conditions
Clear dark sky with meteor shower or high aurora forecast
Up
Only when cloud cover allows
Friday evening in fall
East (town)
Stadium lights glow
Deep winter, cold snap
Down (cutaway)
Animals hibernating under snow
Wildlife event scheduled at a view
That view
e.g. deer at the lake at dusk
Nothing special
Drift through quiet views
Weighted so it doesn't repeat the same view back to back
Scoring is weighted, not fixed: each trigger adds interest to a view, recently visited views lose some, and a small stable random factor keeps it from being predictable. Exact weights are tuning values, set during the prototype.
Sky, time and astronomy
The sky is computed from the real sun elevation at the home location (zip 98815), not fixed hours, and every layer (mountain highlights, shadows, water, windows) reads from that one lighting state.
• Light phases: before dawn, dawn, morning, midday, afternoon, golden hour, sunset, dusk, night. Transitions blend continuously.
• Sun: moves in a real arc and rises or sets at the true compass bearing, so it appears in the right view.
• Moon: real phase (all eight), real rise and set and position.
• Stars: fade in with darkness and are hidden by cloud. Constellations match the date and latitude.
• Meteors: occasional shooting stars on clear nights, more during real annual showers such as the Perseids (August) and Geminids (December).
• Aurora: shown only when a public geomagnetic forecast is high. Whether a free, reliable feed exists for this is unconfirmed (see Open questions).
• Night lights: lookout and town windows glow after dark.
Seasons, weather and holidays
The season sets the baseline world and real weather modifies it. Central Washington is the reference: dry golden foothills, evergreen forest, orchards, mountains and water, not a lush rainforest.
Season
Months
Baseline look
Winter
Nov–Feb
Snowy peaks, bare deciduous trees, frost, short days, chimney smoke
Spring
Mar–May
Melting snow, orchard blossoms, wildflowers, high creek
Summer
Jun–Aug
Golden dry foothills, long evenings, possible wildfire haze
Autumn
Sep–Oct
Gold larches on the peaks, harvest, falling leaves, earlier sunsets
Weather comes from a free weather service using zip 98815, refreshed about every 30 minutes and cached. It maps to clear, partly cloudy, overcast, rain, snow, wind, fog, thunderstorm, freezing and hot. Current conditions drive the scene; forecasts only influence where the camera looks (an incoming storm). If data is stale or missing, the scene falls back to a calm seasonal default rather than guessing.
Holidays add details on top of the season and remove them automatically: lights on the lookout and town in December, pumpkins in October, flags around July 4, Santa's sleigh across the sky on Christmas Eve night.
Wildlife and rare discoveries
Wildlife follows time, season and weather, and only a few animals appear at once. Rare events are discoveries, never announced.
• Wildlife: deer at the lake at dawn and dusk, geese in spring and fall, songbirds by day, an owl at dusk, an eagle over the lake, a hawk riding summer thermals, fish rises on calm water.
• Ambient motion: drifting clouds, swaying trees, rippling water, chimney smoke, falling leaves or snow.
• Rare events: a rainbow after rain clears with the sun behind the camera, a hot air balloon over the foothills, a meteor fireball, animal tracks after fresh snow, a freight train's headlight crossing the valley at night.
• Stable randomness: rare events are scheduled from a seed based on the date, so restarting the PC doesn't reroll them.
The cutaway hillside
The cutaway is the "look down" view: the camera tilts toward the ground below the tower and the hillside opens as a cross-section. It shows the life above and below the surface at once.
• Above ground: meadow, trail, snowpack depth in winter, wildflowers in spring.
• Below ground: burrows (marmot, ground squirrel, chipmunk), tree roots, rock layers, a spring-fed creek.
• Seasonal logic: animals hibernate under the snow in winter, wake and emerge in spring, and stock burrows in autumn. Roots and the creek respond to snowmelt.
• Weather logic: rain soaks visibly into the soil, and snowpack builds and melts with real temperatures.
• Transition: the ground line rises up the screen as the camera tilts, then a clean slice reveals the cross-section. It reverses when tilting back up.
The town
The valley town is a quiet ski and logging town modeled on Leavenworth's setting in the 1980s, with none of the tourist attractions. It's a working town, not a destination.
• Setting: river valley at the mouth of a canyon, steep forested ridges on both sides, orchards on the flats toward the lower valley.
• Logging: a sawmill with a log pond and lumber stacks, log trucks on the highway, a rail line through town carrying freight trains.
• Skiing: a small local ski hill with a rope tow and a ski jump, lit for night skiing in winter.
• Town fabric: plain wood and brick storefronts (no Bavarian facades), a diner, gas station, grange hall, church steeple, school and football field, 1980s pickups and station wagons.
• Routines: mill steam and lights at shift change, school bus on weekday mornings, Friday night football in fall, ski hill lights on winter evenings, freight train a few times a day.
The town is fictional and inspired by the place, so details don't need to be historically exact.
Travel (later phase)
Travel is the long-term goal, but it ships after the director ties the views together. The lookout is built so that travel is an extension, not a rebuild.
• Built for travel from day one: the world is a real top-down map (lookout, lake, town, trail at real positions), and the camera has a location, a facing direction and a tilt. In the first version the location simply never changes.
• Not a painted panorama: a single scrolling strip would be faster to build, but it can't be walked into, so it's ruled out.
• How travel looks: side-on, not first-person 3D. The camera faces along the trail and the layered world scrolls past, near trees fast and far mountains slow, until the destination comes into view.
• First trip: lookout down to the lake and back, as a proof of concept.
• Town: needs two levels of detail, a distant version seen from the lookout and a close-up version on arrival, so it comes last.
Clock
Recommendation: a digital clock that is lit by the scene's own light. It is drawn in the sky just above the ridgeline and takes its color from the current sky, so it reads as part of the atmosphere until you look for it.
Why digital, not analog: an in-world analog clock (say, on the lookout's wall) fits the theme but disappears whenever the camera turns away, tilts down, or travels. The clock has to be findable in every view, so it can't be tied to one object. Digital also reads faster from 12 ft than clock hands.
How it blends in
• Color from the light: the same lighting state that colors the sky tints the digits. Pale cream and softly glowing at night, deep slate at bright midday, warm amber at golden hour.
• Soft edges: a faint atmospheric glow around the digits, like light through haze, instead of a hard outline or box.
• Placement: lower part of the sky band, left or right of center, clear of the sun and moon's usual paths. In the cutaway view it sits in the strip of sky above the surface.
• During camera moves: it stays in place while the world turns behind it and re-tints smoothly to the new view's sky.
How it stays easy to read
• Digit height 8–10% of screen height (about 3–4" on the TV).
• Medium-weight, slightly rounded sans with fixed-width digits so the time doesn't shift sideways as numbers change. Thin weights vanish at distance.
• A contrast floor: the engine checks the sky behind the digits and raises glow or adjusts the tint whenever contrast drops below about 4.5:1 (a cloud, a bright sunrise).
• Format 7:42: 12-hour, no seconds, steady colon. Seconds and blinking add motion that pulls the eye when you're not looking for it.
• A small date line under the time ("Thu, Dec 3") at about 2–2.5% of screen height, just under 1" tall. It is deliberately quieter than the time; much smaller won't be readable from the couch.
Burn-in: the clock is the only element that doesn't pan, so it drifts slowly within its zone (a few pixels every few minutes) and changes position when the camera moves to a new view.
Burn-in and night behavior
Constant slow camera movement is the main burn-in protection: no part of the world holds the same pixels for more than a few minutes.
• Nothing fixed: no static overlays or frames. The clock drifts (see Clock).
• Late night: from 10:30 pm the whole scene dims to a lower brightness. At 11 pm it settles on a dim star view and fades to near-black with only faint stars and the clock. It brightens again at real civil dawn, so the end time follows the season instead of a fixed hour.
• Panel type: the TV is believed to be OLED, so burn-in protection is a firm requirement. The clock gets extra care: capped brightness (never pure white) and a wider drift range, since it's the only element that doesn't pan.
• Power: the near-black night mode also cuts power use if the TV stays on.
Technical approach
A single HTML page draws everything on a canvas in code, with no image files. Working out what the world looks like is kept separate from drawing it.
1.  Inputs: clock, home location, weather feed (cached), optional sky feeds (aurora, meteor shower calendar).
2.  World state: computes sun and moon position, light phase, season, weather effects, holidays, wildlife and rare events. This updates every minute or so, not every frame.
3.  Director: scores the views and decides where the camera goes next.
4.  Renderer: draws the layers back to front from the world state and camera: sky, sun and moon, stars, far mountains, foothills, forest, water, structures, vegetation, weather, wildlife, foreground, clock.
Performance: a 4K canvas is a lot of pixels. The scene renders at a capped resolution (around 1080p to 1440p) and scales up, which looks identical from 12 ft. Frame rate is modest (around 30 fps), and the sky and far layers are cached and only redrawn when the light changes.
Preview parameters for testing any condition without waiting for it, e.g. ?hour=21&season=winter&weather=snow&moon=full&view=down&moment=aurora. Previews never write to the weather cache.
Build phases
The build goes one view at a time, each finished for the current season and running on the TV before the next starts. The lake comes first; the lookout's director, which ties the views together, comes after the views exist.
1.  North: the lake, winter first. Builds the shared engine with it: sky and lighting state, sun and moon, weather feed, seasons, clock and night fade. Water reflections, ripples, snowfall on the water and shoreline wildlife. Because nothing pans yet, the whole view drifts very slowly for burn-in protection. A finished screensaver on its own.
2.  Up: the full sky. Stars, moon phases, meteors and aurora, reusing the sky engine.
3.  West: Cascade peaks. Sunsets, alpenglow and incoming weather.
4.  East: the valley. Sunrises, orchards and the distant town with its routines (mill steam, school bus, Friday stadium lights, freight train).
5.  South: the foothills. Golden hills and the trail down.
6.  The lookout director. Turns, tilts and dwell between the five views, making the world 360°.
7.  The cutaway. The look-down view with hibernation, snowpack and creek logic.
8.  First trip. Lookout to the lake and back, side-on, proving travel works on the same world map.
9.  The town up close. The close-up version for arrival.
Seasons are added to every finished view before each season arrives, rather than all four up front. Scope guard: no second view until the lake looks right on the actual TV from the couch.
Open questions
[ ] Confirm the TV is OLED (model number settles it) . Decided: TV is QLED.
[ ] Near-black start time: decided, 11 pm (moved from 8:30 pm so the night sky, meteors and aurora stay visible while it's dark).
[ ] Which free data feeds are reliable for aurora and air quality? Not yet checked.
[ ] Which screensaver tool on Windows: Lively Wallpaper or another option? To be tested on the PC.