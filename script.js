const playlists = [
    {
        name: "On Repeat",
        songs: [
            {
                songName: "Es La Que Va",
                songArtist: "Los Nota Lokos",
                songAudio: "./assets/audio/eslaqueva.mp3"
            }, {}, {}
        ],
    }, {}, {}
]

var title = document.title

var back = document.getElementById("back-button");
var centre = document.getElementById("centre-button");
var next = document.getElementById("next-button");

var songName = document.getElementById("song-name");
var songArtist = document.getElementById("song-artist");

var index = 0;
var audioOn = false;
let audio = null;

if (audioOn) {
    title.textContent = "listening";
}

function playSong(song) {
    if (audio) audio.pause();

    audio = new Audio(song);
    audio.volume = 0.3;
    audio.currentTime = 0;
    audio.play();

    audioOn = true;
}

back.onclick = () => {
    index -= 1;
    if (index < 0) index = index + playlists[0].songs.length;
    playSong(playlists[0].songs[index].songAudio);

    songName.textContent = playlists[0].songs[index].songName;
    songArtist.textContent = playlists[0].songs[index].songArtist;
};

next.onclick = () => {
    index += 1;
    if (index > playlists[0].songs.length) index = index - playlists[0].songs.length - 1;
    playSong(playlists[0].songs[index].songAudio);

    songName.textContent = playlists[0].songs[index].songName;
    songArtist.textContent = playlists[0].songs[index].songArtist;
};

centre.onclick = () => {
    if (audioOn) {
        audioOn = false; audio.pause();
    }
    else {
        audioOn = true;
        playSong(playlists[0].songs[index].songAudio);
        songName.textContent = playlists[0].songs[index].songName;
        songArtist.textContent = playlists[0].songs[index].songArtist;
    }
};