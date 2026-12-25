(() => {
  "use strict";

  const SITE_URL = "https://ec92009.github.io/folk-satire/";
  const BASE_TITLE = "The Heretic's Broadside";

  const TRACKS = [
    {
      slug: "milking-bulls",
      roman: "I",
      title: "Milking Bulls for Buttermilk",
      topic: "Creationism",
      key: "A minor",
      bpm: 134,
      duration: "2:20",
      note: "From Bishop Ussher's 4004 B.C. pocket watch to Kentucky plywood arks, banana apologetics, Crocoducks, and Doctor Dino's mailbox degree.",
      video: "videos/milking-bulls.mp4",
      audio: "audio/milking-bulls.mp3",
      poster: "posters/milking-bulls.jpg",
      sections: [
        {
          label: "Verse 1",
          kind: "verse",
          lines: [
            "Old Bishop Ussher counted kings",
            "To date this muddy rock,",
            "Four thousand four B.C., he swore,",
            "Right after six o'clock!",
            "So toss your carbon dating out",
            "And call the fossils fake,",
            "You've got to pawn your brains for scraps",
            "To keep this grift awake!"
          ]
        },
        {
          label: "Chorus",
          kind: "chorus",
          lines: [
            "Oh, grab your banjo, stomp your boots,",
            "And toss your brain outside!",
            "Six thousand years of holy dirt,",
            "And God's still mortified!",
            "Just plug your ears and holler loud",
            "Whenever science laughs,",
            "You're milking bulls for buttermilk",
            "And bragging on the calf!"
          ]
        },
        {
          label: "Verse 2",
          kind: "verse",
          lines: [
            "Down in Kentucky, Ken Ham built",
            "A boat of steel and pine,",
            "With diesel cranes and tax rebates",
            "And Noah on the sign.",
            "He parks a vegan T-Rex in",
            "His plywood floating zoo,",
            "Then squawks, \"Were you there?\" at the gate",
            "While fleecing half the pew!"
          ]
        },
        {
          label: "Chorus",
          kind: "chorus",
          lines: [
            "Oh, grab your banjo, stomp your boots,",
            "And toss your brain outside!",
            "Six thousand years of holy dirt,",
            "And God's still mortified!",
            "Just plug your ears and holler loud",
            "Whenever science laughs,",
            "You're milking bulls for buttermilk",
            "And bragging on the calf!"
          ]
        },
        {
          label: "Verse 3",
          kind: "verse",
          lines: [
            "Ray Comfort waved a yellow fruit,",
            "\"Behold the Lord's design!\"",
            "\"It fits my hand, it peels so nice,",
            "Checkmate, you godless swine!\"",
            "Too dense to know that farmers bred",
            "That mutant, seedless snack,",
            "While Kirk held up a Crocoduck,",
            "Two nitwits back to back!"
          ]
        },
        {
          label: "Instrumental Break",
          kind: "stage",
          lines: [
            "(Wild fast fiddle and clawhammer banjo duel)"
          ]
        },
        {
          label: "Bridge",
          kind: "verse",
          lines: [
            "Now hail old \"Doctor Dino,\" boys,",
            "Kent Hovind's fake degree",
            "Came from a mailbox Bible shack",
            "That flunked biology.",
            "He preached a magic vapor dome",
            "While stiffing Uncle Sam,",
            "Then sat nine years in prison grays",
            "To nurse his holy scam!"
          ]
        },
        {
          label: "Chorus",
          kind: "chorus",
          lines: [
            "Oh, grab your banjo, stomp your boots,",
            "And toss your brain outside!",
            "Six thousand years of holy dirt,",
            "And God's still mortified!",
            "Just plug your ears and holler loud",
            "Whenever science laughs,",
            "You're milking bulls for buttermilk",
            "And bragging on the calf!"
          ]
        },
        {
          label: "Outro",
          kind: "verse",
          lines: [
            "So bless your hearts, you stubborn fools,",
            "Go polish up your pew,",
            "If God made Adam out of mud,",
            "He rushed the batch on you!"
          ]
        }
      ]
    },
    {
      slug: "pancake",
      roman: "II",
      title: "Pancake in a Snow-Globe",
      topic: "Flat Earth",
      key: "D minor",
      bpm: 136,
      duration: "2:18",
      note: "A jaunty lament for ditch-side spyglasses, fifteen-degrees-an-hour laser gyros, flashlight experiments, and laser-toting Antarctic penguins.",
      video: "videos/pancake-in-a-snowglobe.mp4",
      audio: "audio/pancake-in-a-snowglobe.mp3",
      poster: "posters/pancake-in-a-snowglobe.jpg",
      sections: [
        {
          label: "Verse 1",
          kind: "verse",
          lines: [
            "Old Rowbotham went wading out",
            "Inside a muddy ditch,",
            "He squinted through a spyglass tube",
            "And called the globe a glitch!",
            "Now YouTube prophets scream online",
            "That NASA guards the shore,",
            "With laser-toting penguins lined",
            "Along an icy door!"
          ]
        },
        {
          label: "Chorus",
          kind: "chorus",
          lines: [
            "Oh, grab your spirit level, boys,",
            "Don't wander near the rim!",
            "A pancake in a snow-globe jar",
            "Where reason's mighty dim!",
            "Just scream \"Perspective!\" at the sun",
            "And swear the ship's still there,",
            "You're buying maps of Narnia",
            "And arguing with air!"
          ]
        },
        {
          label: "Verse 2",
          kind: "verse",
          lines: [
            "Bob Knodel dropped full twenty grand",
            "To prove we never spin,",
            "His laser gyro caught the drift",
            "And wiped away his grin!",
            "Fifteen degrees an hour, Bob,",
            "His own machine confessed,",
            "Then Jeran shone his flashlight beam",
            "And failed his homemade test!"
          ]
        },
        {
          label: "Chorus",
          kind: "chorus",
          lines: [
            "Oh, grab your spirit level, boys,",
            "Don't wander near the rim!",
            "A pancake in a snow-globe jar",
            "Where reason's mighty dim!",
            "Just scream \"Perspective!\" at the sun",
            "And swear the ship's still there,",
            "You're buying maps of Narnia",
            "And arguing with air!"
          ]
        },
        {
          label: "Verse 3",
          kind: "verse",
          lines: [
            "Mark Sargent wears his own damn name",
            "Across his chest with pride,",
            "Swearing we're trapped in Truman's dome",
            "With lizards right outside!",
            "While Eric Dubay hawks his grift",
            "And Kyrie flunks the sky,",
            "They lay a level on a plane",
            "To prove the globe's a lie!"
          ]
        },
        {
          label: "Instrumental Break",
          kind: "stage",
          lines: [
            "(Fast fiddle and clawhammer banjo break)"
          ]
        },
        {
          label: "Bridge",
          kind: "verse",
          lines: [
            "They swear old gravity's a hoax,",
            "Just buoyancy and weight,",
            "Yet never tell you which way's down",
            "Or why things drop so straight!",
            "Two thousand years back, Greeks used sticks",
            "To measure round the ball,",
            "Yet grown men with a smartphone still",
            "Believe an icy wall!"
          ]
        },
        {
          label: "Chorus",
          kind: "chorus",
          lines: [
            "Oh, grab your spirit level, boys,",
            "Don't wander near the rim!",
            "A pancake in a snow-globe jar",
            "Where reason's mighty dim!",
            "Just scream \"Perspective!\" at the sun",
            "And swear the ship's still there,",
            "You're buying maps of Narnia",
            "And arguing with air!"
          ]
        },
        {
          label: "Outro",
          kind: "verse",
          lines: [
            "So guard your precious icy rim,",
            "And holler at the skies,",
            "The only thing that's truly flat",
            "Is right between your eyes!"
          ]
        }
      ]
    },
    {
      slug: "noahs-ark",
      roman: "III",
      title: "Two by Two in a Wooden Tub",
      topic: "Noah's Ark",
      key: "A minor",
      bpm: 132,
      duration: "2:21",
      note: "Termites, penguins, fresh eucalyptus logistics, Ararat rock-huggers, and forty tons of barnyard pie crammed behind one bolted window.",
      video: "videos/two-by-two-wooden-tub.mp4",
      audio: "audio/two-by-two-wooden-tub.mp3",
      poster: "posters/two-by-two-wooden-tub.jpg",
      sections: [
        {
          label: "Verse 1",
          kind: "verse",
          lines: [
            "Six hundred winters in his bones,",
            "Old Noah grabbed an axe,",
            "To build a boat four fifty long",
            "From gopher-wood and wax!",
            "With just three boys and rusty saws",
            "He nailed the timbers tight,",
            "Then boarded hungry termites and",
            "Two woodpeckers that night!"
          ]
        },
        {
          label: "Chorus",
          kind: "chorus",
          lines: [
            "Oh, grab your shovel, hold your nose,",
            "And march 'em two by two!",
            "One tiny window bolted shut",
            "On God's own floating zoo!",
            "Eight folks to scoop a mountain load",
            "Of steaming barnyard pie,",
            "While lions chew on broccoli",
            "And all the fishes die!"
          ]
        },
        {
          label: "Verse 2",
          kind: "verse",
          lines: [
            "The kangaroos swam half the globe",
            "From sunny Aussie sand,",
            "Then hopped back home without a bone",
            "Dropped anywhere on land!",
            "A sweaty polar bear sat cramped",
            "Beside a sloth so slow,",
            "While penguins hiked ten thousand miles",
            "Without a drop of snow!"
          ]
        },
        {
          label: "Chorus",
          kind: "chorus",
          lines: [
            "Oh, grab your shovel, hold your nose,",
            "And march 'em two by two!",
            "One tiny window bolted shut",
            "On God's own floating zoo!",
            "Eight folks to scoop a mountain load",
            "Of steaming barnyard pie,",
            "While lions chew on broccoli",
            "And all the fishes die!"
          ]
        },
        {
          label: "Verse 3",
          kind: "verse",
          lines: [
            "Ron Wyatt found a boat-shaped rock",
            "And swore it was the keel,",
            "While Ararat's bold con-man crew",
            "Sold timber none too real!",
            "Bob Cornuke climbed a mountain ridge",
            "To hug a blackened stone,",
            "While preachers hawk a splintered plank",
            "They whittled on their own!"
          ]
        },
        {
          label: "Instrumental Break",
          kind: "stage",
          lines: [
            "(Fast fiddle and clawhammer banjo break)"
          ]
        },
        {
          label: "Bridge",
          kind: "verse",
          lines: [
            "A wooden hull that oversized",
            "Would snap in gentle swells,",
            "With forty tons of fresh manure",
            "And eighty kinds of smells!",
            "Did Noah host the tapeworms too,",
            "The ringworm and the fleas,",
            "While hauling eucalyptus leaves",
            "Across the flooded seas?"
          ]
        },
        {
          label: "Chorus",
          kind: "chorus",
          lines: [
            "Oh, grab your shovel, hold your nose,",
            "And march 'em two by two!",
            "One tiny window bolted shut",
            "On God's own floating zoo!",
            "Eight folks to scoop a mountain load",
            "Of steaming barnyard pie,",
            "While lions chew on broccoli",
            "And all the fishes die!"
          ]
        },
        {
          label: "Outro",
          kind: "verse",
          lines: [
            "So raise a pint to Noah's tub",
            "And marvel at the tale,",
            "A story full of bigger leaks",
            "Than Jonah's soggy whale!"
          ]
        }
      ]
    }
  ];

  // Elements
  const videoPlayer = document.getElementById("videoPlayer");
  const audioPlayer = document.getElementById("audioPlayer");
  const audioDrawer = document.getElementById("audioDrawer");
  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const audioTrackLabel = document.getElementById("audioTrackLabel");

  const trackNum = document.getElementById("trackNum");
  const trackTopic = document.getElementById("trackTopic");
  const trackMeta = document.getElementById("trackMeta");
  const trackTitle = document.getElementById("trackTitle");
  const trackNote = document.getElementById("trackNote");

  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const autoplayCheck = document.getElementById("autoplayCheck");
  const shareBtn = document.getElementById("shareBtn");
  const copyTrilogyBtn = document.getElementById("copyTrilogyBtn");
  const downloadVideoLink = document.getElementById("downloadVideoLink");
  const downloadAudioLink = document.getElementById("downloadAudioLink");

  const playlistGrid = document.getElementById("playlistGrid");
  const lyricsTrackTitle = document.getElementById("lyricsTrackTitle");
  const lyricsBody = document.getElementById("lyricsBody");
  const toggleLyricsBtn = document.getElementById("toggleLyricsBtn");
  const toastEl = document.getElementById("toast");

  let currentIndex = 0;
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_err) {
      showToast("Copy failed — copy the URL from your address bar");
    }
    document.body.removeChild(ta);
  }

  function findIndexByHash() {
    const raw = window.location.hash.replace(/^#/, "").trim().toLowerCase();
    const idx = TRACKS.findIndex((t) => t.slug === raw);
    return idx >= 0 ? idx : 0;
  }

  function buildPlaylist() {
    playlistGrid.innerHTML = "";
    TRACKS.forEach((track, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "track-card";
      card.setAttribute("role", "listitem");
      card.dataset.slug = track.slug;
      card.innerHTML = `
        <div class="card-thumb">
          <img src="${track.poster}" alt="${track.title} woodcut artwork" loading="lazy" />
          <span class="roman-badge">${track.roman}</span>
          <span class="playing-pill" hidden>Now Playing</span>
          <span class="duration-pill">${track.duration}</span>
        </div>
        <div class="card-body">
          <span class="card-topic">${track.topic}</span>
          <h3 class="card-title">${track.title}</h3>
          <span class="card-meta">${track.key} &middot; ${track.bpm} BPM</span>
        </div>
      `;
      card.addEventListener("click", () => {
        selectTrack(idx, { autoPlay: true, updateHash: true, scrollToPlayer: true });
      });
      playlistGrid.appendChild(card);
    });
  }

  function renderLyrics(track) {
    lyricsTrackTitle.textContent = track.title;
    const frag = document.createDocumentFragment();
    track.sections.forEach((section) => {
      const block = document.createElement("div");
      block.className = "lyric-block";

      const label = document.createElement("h3");
      label.className = "lyric-label";
      if (section.kind === "chorus") label.classList.add("is-chorus");
      label.textContent = section.label;

      const lines = document.createElement("p");
      lines.className = "lyric-lines";
      if (section.kind === "chorus") lines.classList.add("is-chorus");
      if (section.kind === "stage") lines.classList.add("is-stage");
      lines.textContent = section.lines.join("\n");

      block.appendChild(label);
      block.appendChild(lines);
      frag.appendChild(block);
    });
    lyricsBody.innerHTML = "";
    lyricsBody.appendChild(frag);
  }

  function updateActiveCard(slug) {
    const cards = playlistGrid.querySelectorAll(".track-card");
    cards.forEach((card) => {
      const isActive = card.dataset.slug === slug;
      card.classList.toggle("active", isActive);
      card.setAttribute("aria-current", isActive ? "true" : "false");
      const pill = card.querySelector(".playing-pill");
      if (pill) pill.hidden = !isActive;
    });
  }

  function safePlay(mediaEl) {
    const promise = mediaEl.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(() => {
        // Browser blocked autoplay with sound — user can click play manually.
      });
    }
  }

  function selectTrack(index, opts = {}) {
    const { autoPlay = false, updateHash = false, scrollToPlayer = false } = opts;
    currentIndex = (index + TRACKS.length) % TRACKS.length;
    const track = TRACKS[currentIndex];

    // Stop current media before switching sources
    videoPlayer.pause();
    audioPlayer.pause();

    // Update video
    videoPlayer.poster = track.poster;
    videoPlayer.src = track.video;
    videoPlayer.load();

    // Update audio
    audioPlayer.src = track.audio;
    audioPlayer.load();
    audioTrackLabel.textContent = track.title;

    // Update metadata & title
    trackNum.textContent = `Ballad ${track.roman}`;
    trackTopic.textContent = track.topic;
    trackMeta.textContent = `${track.key} · ${track.bpm} BPM · ${track.duration}`;
    trackTitle.textContent = track.title;
    trackNote.textContent = track.note;
    document.title = `${track.title} — ${BASE_TITLE}`;

    // Update downloads
    downloadVideoLink.href = track.video;
    downloadVideoLink.setAttribute("download", `${track.slug}.mp4`);
    downloadAudioLink.href = track.audio;
    downloadAudioLink.setAttribute("download", `${track.slug}.mp3`);

    // Update cards & lyrics
    updateActiveCard(track.slug);
    renderLyrics(track);

    // Update hash without cluttering history during initial load
    if (updateHash) {
      const nextHash = `#${track.slug}`;
      if (window.location.hash !== nextHash) {
        if (window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(null, "", nextHash);
        } else {
          window.location.hash = nextHash;
        }
      }
    }

    if (scrollToPlayer) {
      const theater = document.querySelector(".theater");
      if (theater) {
        theater.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    if (autoPlay) {
      if (!audioDrawer.hidden && audioPlayer.dataset.preferred === "true") {
        safePlay(audioPlayer);
      } else {
        safePlay(videoPlayer);
      }
    }
  }

  // Mutually exclusive playback
  videoPlayer.addEventListener("play", () => {
    audioPlayer.dataset.preferred = "false";
    if (!audioPlayer.paused) audioPlayer.pause();
  });

  audioPlayer.addEventListener("play", () => {
    audioPlayer.dataset.preferred = "true";
    if (!videoPlayer.paused) videoPlayer.pause();
  });

  // Auto-advance on track end
  videoPlayer.addEventListener("ended", () => {
    if (autoplayCheck.checked) {
      selectTrack(currentIndex + 1, { autoPlay: true, updateHash: true });
    }
  });

  audioPlayer.addEventListener("ended", () => {
    if (autoplayCheck.checked) {
      selectTrack(currentIndex + 1, { autoPlay: true, updateHash: true });
    }
  });

  // Buttons
  prevBtn.addEventListener("click", () => {
    selectTrack(currentIndex - 1, { autoPlay: true, updateHash: true });
  });

  nextBtn.addEventListener("click", () => {
    selectTrack(currentIndex + 1, { autoPlay: true, updateHash: true });
  });

  audioToggleBtn.addEventListener("click", () => {
    const willOpen = audioDrawer.hidden;
    audioDrawer.hidden = !willOpen;
    audioToggleBtn.setAttribute("aria-expanded", String(willOpen));
    audioToggleBtn.textContent = willOpen ? "Hide Audio Player" : "Audio Only";
    if (willOpen && !videoPlayer.paused) {
      const t = videoPlayer.currentTime;
      videoPlayer.pause();
      if (t > 0 && Number.isFinite(t)) {
        try {
          audioPlayer.currentTime = t;
        } catch (_err) {
          // Ignore seek errors before metadata loads
        }
      }
    }
  });

  shareBtn.addEventListener("click", () => {
    const track = TRACKS[currentIndex];
    const url = `${SITE_URL}#${track.slug}`;
    copyText(url, `Link copied: ${track.title}`);
  });

  copyTrilogyBtn.addEventListener("click", () => {
    copyText(SITE_URL, "Full trilogy link copied!");
  });

  toggleLyricsBtn.addEventListener("click", () => {
    const isExpanded = toggleLyricsBtn.getAttribute("aria-expanded") === "true";
    const next = !isExpanded;
    toggleLyricsBtn.setAttribute("aria-expanded", String(next));
    toggleLyricsBtn.textContent = next ? "Hide Lyrics" : "Show Lyrics";
    lyricsBody.hidden = !next;
  });

  window.addEventListener("hashchange", () => {
    const idx = findIndexByHash();
    if (idx !== currentIndex) {
      selectTrack(idx, { autoPlay: false, updateHash: false });
    }
  });

  // Init
  buildPlaylist();
  const initialIndex = findIndexByHash();
  selectTrack(initialIndex, { autoPlay: false, updateHash: false });
})();
