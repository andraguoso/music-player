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
    }, {
        name: "Liked Songs",
        songs: [
            {
                title: "Ni tu ni nadie",
                artist: "Alaska y Dinarama",
                file: "./assets/audio/nituninadie.mp3",
                cover: ""
            },

            {
                title: "Jude Law And A Semester Abroad",
                artist: "Brand New",
                file: "./assets/audio/judelawandasemesterabroad.mp3",
                cover: ""
            },

            {
                title: "Down Under",
                artist: "Men at Work",
                file: "./assets/audio/downunder.mp3",
                cover: ""
            }
        ]
    }, {}
]


const back = document.getElementById("back-button");
const centre = document.getElementById("centre-button");
const next = document.getElementById("next-button");

const options = document.getElementById("playlist-options");

const playlistName = document.getElementById("playlist-name");

const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");
const songImage = document.getElementById("song-image");

let index = 0;
let now = 0;
let audioOn = false;
let audio = null;



function playSong(song) {
    if (audio) audio.pause();

    audio = new Audio(song);
    audio.volume = 0.3;
    audio.currentTime = 0;
    audio.play();

    audioOn = true;
}

function updateDisplay(index) {
    if (audioOn) document.title = "listening";

    playlistName.textContent = playlists[now].name;
    songName.textContent = playlists[now].songs[index].title;
    songArtist.textContent = playlists[now].songs[index].artist;
}

back.onclick = () => {
    index -= 1;
    if (index < 0) index = index + playlists[now].songs.length;
    playSong(playlists[now].songs[index].file);

    updateDisplay(index);
};

next.onclick = () => {
    index += 1;
    if (index >= playlists[now].songs.length) {
        index = index - playlists[now].songs.length;
        now += 1;
        if (now >= playlists.length) now = playlists.length - now;
    }
    playSong(playlists[now].songs[index].file);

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
            playSong(playlists[now].songs[index].file);
            updateDisplay(index);
        }
        else audio.play();
    }
};