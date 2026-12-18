/* =====================================================================
   MEDIA: the site uses only 5 pre-wedding photos.
   ---------------------------------------------------------------------
   TEMPORARY PHOTOS: the U("…") entries are free-licence placeholder photos
   from Unsplash (unsplash.com/license). Replace each one with your own
   pre-wedding photo, for example:   "media/photos/prewedding-1.jpg"
   Tips: JPG/WebP, ~2000 px on the long side, under ~400 KB each.
   Portrait (vertical) photos look best.
   ===================================================================== */
(function () {
  const U = id => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=72";

  /* Your 5 pre-wedding photos (order matters, see where each one is used below) */
  const photos = [
    U("1722952934708-749c22eb2e58"),   // 1: hero arch (slideshow) + pre-wedding strip
    U("1775566417313-e57b7c47716c"),   // 2: hero arch (slideshow) + invitation letter + pre-wedding strip
    U("1769776820288-6323be041a1f"),   // 3: pre-wedding strip + inside the big "04 · 03 · 27"
    U("1735052712464-9d24b69be5f5"),   // 4: pre-wedding strip
    U("1599462616558-2b75fd26a283")    // 5: pre-wedding strip + closing screen
  ];

  window.MEDIA = {
    photos,
    hero: [photos[0], photos[1]],
    letter: photos[1],
    story: photos,                 // the "pre-wedding" strip shows all 5
    saveDate: photos[2],
    closing: photos[4],

    /* Photo beside each function card (change any of them to another photo) */
    eventPhotos: {
      sanji: photos[0], dandiya: photos[1], mandap: photos[2], mameru: photos[3],
      bhojan: photos[4], jaan: photos[0], hastmelap: photos[1]
    },

    /* Top painting on the first screen (Shiv-Parvati hands, wide image ~2000×1000).
       Leave "" to show photo 1 there, softened to look painted. */
    art: "media/art/shiv-parvati.jpg",   // original painting made with Figma AI for this site

    /* Pre-wedding videos: MP4 files in media/videos, or YouTube links (optional) */
    videos: [
      // { src: "media/videos/pre-wedding.mp4", poster: "media/photos/prewedding-1.jpg" },
      // { youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX" }
    ],

    /* Background music (MP3). Leave "" to hide the music button. */
    music: ""   // e.g. "media/music/wedding-theme.mp3"
  };
})();
