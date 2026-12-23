const playlists = [
    {
        name: "On Repeat",
        songs: [
            {
                title: "Melatonin",
                artist: "Tinashe",
                file: "./assets/audio/melatonin.mp3",
                cover: ""
            },

            {
                title: "Es La Que Va",
                artist: "Los Nota Lokos",
                file: "./assets/audio/eslaqueva.mp3",
                cover: ""
            },

            {
                title: "Shut Up and Drive",
                artist: "Rihanna",
                file: "./assets/audio/shutupanddrive.mp3",
                cover: ""
            }
        ],
    }, {}, {}
]


const back = document.getElementById("back-button");
const centre = document.getElementById("centre-button");
const next = document.getElementById("next-button");

const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");
const songImage = document.getElementById("song-image");

let index = 0;
let audioOn = false;
let audio = null;

if (audioOn) {
    document.title = "listening";
}

function playSong(song) {
    if (audio) audio.pause();

    audio = new Audio(song);
    audio.volume = 0.3;
    audio.currentTime = 0;
    audio.play();

    audioOn = true;
}

function updateDisplay(index) {
    songName.textContent = playlists[0].songs[index].title;
    songArtist.textContent = playlists[0].songs[index].artist;
}

back.onclick = () => {
    index -= 1;
    if (index < 0) index = index + playlists[0].songs.length;
    playSong(playlists[0].songs[index].file);

    updateDisplay(index);
};

next.onclick = () => {
    index += 1;
    if (index >= playlists[0].songs.length) index = index - playlists[0].songs.length;
    playSong(playlists[0].songs[index].file);

    updateDisplay(index);
};

centre.onclick = () => {
    if (audioOn) {
        audioOn = false; audio.pause();
        centre.textContent = "play";
    }
    else {
        audioOn = true;
        centre.textContent = "pause";
        if (audio === null) {
            playSong(playlists[0].songs[index].file);
            updateDisplay(index);
        }
        else audio.play();
    }
};