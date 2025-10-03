document
  .getElementById("details-dropdown")
  .addEventListener("click", function () {
    let dropdownContent = document.querySelector(".details-border");
    if (dropdownContent.style.display === "block") {
      dropdownContent.style.display = "none";
      this.textContent = "Details ⮟";
    } else {
      dropdownContent.style.display = "block";
      this.textContent = "Details ⮝";
    }
  });

const songs = [
  {
    title: "Die For You",
    artist: "The Weeknd",
    album: "Starboy",
    genre: "R&B",
    release: "2016",
    image: "../Assets/image/Die_for_you_img.jfif",
    audio: "../Assets/music/The weeknd -Die For You - song.mp3",
    lyrics: "../Assets/lyrics/die_for_you_lyrics.txt",
  },
  {
    title: "drunk text",
    artist: "Henry Moodie",
    album: "Bravo Hits 120",
    genre: "Pop",
    release: "2023",
    image: "../Assets/image/Drunk_text_img.jpg",
    audio: "../Assets/music/Henry Moodie  - drunk text - song.mp3",
    lyrics: "../Assets/lyrics/drunk_text_lyrics.txt",
  },
  {
    title: "End of Beginning",
    artist: "Joe Keery",
    album: "Decide",
    genre: "Rock",
    release: "2022",
    image: "../Assets/image/End_of_beginning_img.png",
    audio: "../Assets/music/Djo - End Of Beginning - song.mp3",
    lyrics: "../Assets/lyrics/end_of_beginning_lyrics.txt",
  },
  {
    title: "Home",
    artist: "Bruno Major",
    album: "A Song for Every Moon",
    genre: "Pop/Rock",
    release: "2017",
    image: "../Assets/image/home_image.jfif",
    audio: "../Assets/music/Bruno Major - Home - song.mp3",
    lyrics: "../Assets/lyrics/home_lyrics.txt",
  },
  {
    title: "THE SHADE",
    artist: "Rex Orange County",
    album: "Who Cares?",
    genre: "Alternative/Indie",
    release: "2022",
    image: "../Assets/image/The_shade_img.png",
    audio: "../Assets/music/Rex Orange County - THE SHADE - song.mp3",
    lyrics: "../Assets/lyrics/the_shade_lyrics.txt",
  },
  {
    title: "LIMBO",
    artist: "Keshi",
    album: "GABRIEL",
    genre: "Pop",
    release: "2022",
    image: "../Assets/image/LIMBO_img.jfif",
    audio: "../Assets/music/keshi - LIMBO - song.mp3",
    lyrics: "../Assets/lyrics/limbo_lyrics.txt",
  },
  {
    title: "Style",
    artist: "Taylor Swift",
    album: "1989",
    genre: "Pop music, Synth-pop",
    release: "2014",
    image: "../Assets/image/Style_img.jfif",
    audio: "../Assets/music/Taylor Swift - Style - song.mp3",
    lyrics: "../Assets/lyrics/style_lyrics.txt",
  },
  {
    title: "Every Summertime",
    artist: "NIKI",
    album: "Shang-Chi and The Legend of The Ten Rings: The Album",
    genre: " R&B ",
    release: "2021",
    image: "../Assets/image/Every_Summertime_img.jfif",
    audio: "../Assets/music/NIKI - Every Summertime  - song.mp3",
    lyrics: "../Assets/lyrics/EverySummertime_lyrics.txt",
  },
  {
    title: "Galway Girl",
    artist: "Ed Sheeran",
    album: "÷",
    genre: "Pop",
    release: "2017",
    image: "../Assets/image/Galway_girl_img.jpg",
    audio: "../Assets/music/Ed Sheeran - Galway Girl - song.mp3",
    lyrics: "../Assets/lyrics/galwaygirl_lyrics.txt",
  },
  {
    title: "Talking to the Moon",
    artist: "Bruno Mars",
    album: "Doo-Wops & Hooligans",
    genre: "Pop music, Rhythm and blues",
    release: "2010",
    image: "../Assets/image/Talking_to_the_moon_img.jfif",
    audio: "../Assets/music/Bruno Mars - Talking To The Moon - song .mp3",
    lyrics: "../Assets/lyrics/talkingToTheMoon_lyrics.txt",
  },
];

let currentSongIndex = 0;

function loadLyrics(lyrics) {
  return fetch(lyrics)
    .then((response) => response.text())
    .catch((error) => {
      console.error("Error loading lyrics:", error);
      return "Lyrics not available";
    });
}

function updateSongDetails(play = false) {
  const song = songs[currentSongIndex];
  const audioPlayer = document.querySelector(".music-player");
  document.getElementById("song-image").src = song.image;
  document.querySelector(".song-title").textContent = song.title;
  audioPlayer.querySelector("source").src = song.audio;
  audioPlayer.load();
  audioPlayer.volume = 0.1;

  loadLyrics(song.lyrics).then((lyrics) => {
    document.querySelector(".lyric").textContent = lyrics;
  });

  document.querySelector(".details-content").innerHTML = `
        <b>Title</b> : ${song.title}
        <b>Artist</b> : ${song.artist}
        <b>Album</b> : ${song.album}
        <b>Genre</b> : ${song.genre}
        <b>Release</b> : ${song.release}
    `;

  if (play) {
    audioPlayer.play();
  }
}

updateSongDetails();

document.querySelector(".arrow-left").addEventListener("click", function () {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  updateSongDetails(true);
});

document.querySelector(".arrow-right").addEventListener("click", function () {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  updateSongDetails(true);
});

document.querySelector(".music-player").addEventListener("ended", function () {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  updateSongDetails(true);
});
