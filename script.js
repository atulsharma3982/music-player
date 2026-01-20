
let currentSong;
let autoPlay = false;
let oldVolume;
let count;
//Get all the song names of a folder in an array
async function getSongs(folder) {
    let a = await fetch(`http://127.0.0.1:3000/songs/${folder}`);
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let songs = [];
    let anchors = div.getElementsByTagName("a");
    for (let index = 0; index < anchors.length; index++) {
        const song = anchors[index].href;
        if (song.endsWith(".mp3")) {
            songs.push(decodeURI(song).split(`${folder}\\`)[1]);
        }
    }
    return songs;
}

//play a song
function playSong(songUrl) {
    if (currentSong instanceof Audio) {
        currentSong.pause();
    }
    currentSong = new Audio(songUrl);
}

function convertToMinutesFromSeconds(seconds) {
    let minutes = Math.floor(seconds / 60);
    let second = Math.floor(seconds - (minutes * 60));
    let final;
    if (second > 9) {
        final = `${minutes}:${second}`;
    }
    else {
        final = `${minutes}:0${second}`;
    }
    return final;
}

//get playlists
async function getPlaylists(url) {
    let a = await fetch(url);
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let playlists = [];
    let anchors = div.getElementsByTagName("a");
    for (let index = 0; index < anchors.length; index++) {
        const folder = decodeURI(anchors[index].href);
        let folderArr = folder.split('/');
        if (folderArr.length > 4) {

            playlists.push(folderArr[3].replace("\\songs\\", "").replace("\\", ""));
        }
    }
    return playlists;
}

//load playlists
async function loadPlaylists(params) {
    let folders = await getPlaylists("http://127.0.0.1:3000/songs/");
    let container = document.querySelector(".playlists");
    if (!(container.innerHTML === "")) {
        container.innerHTML = "";
    }
    if (container.innerHTML === "") {
        for (const folder of folders) {
            container.innerHTML += `
                <div class="pointer flex p2">
                <img src="assets/circlePlay.svg" alt="playlist">
                <p>${folder}</p>
                </div>
                `;
        }
    }
    await loadSongsOfPlaylist(folders[0]);
}

//Load songs of a playlist
//currently load the only playlist
async function loadSongsOfPlaylist(folder) {
    count = 0;
    let songs = await getSongs(folder);
    let container = document.querySelector(".container");
    if (!(container.innerHTML === "")) {
        container.innerHTML = "";
    }
    if (container.innerHTML === "") {
        for (const song of songs) {
            let currentSong = new Audio(`http://127.0.0.1:3000/songs/${folder}/${encodeURI(song)}`);
            let duration;
            currentSong.addEventListener("loadedmetadata", () => {
                duration = currentSong.duration;
                container.innerHTML += `
                <div id="card${count++}" class="card" data-url="${currentSong.currentSrc}">
                <div class="song">
                <div class="image">
                <img width="35" src="assets/vinyl-disk-retro-style/35d49684-c1f8-48e9-8ba0-7951bc7e78b8.jpg" alt="disk">
                
                        </div>
                        <div class="title">
                        <p>
                        ${song.split("-")[0]}
                        </p>
                        <p>
                            ${song.split("-")[1].replace(".mp3", "")}
                        </p>
                        </div>
                    </div>
                    <div class="duration">
                    ${convertToMinutesFromSeconds(duration)}
                    </div>
                    <div class="addToPlaylist">
                    <img src="assets/logo2.svg" alt="song">
                    </div>
                    </div>
            `;
            });
        }
    }
    autoPlay = false;
}

//Loading a song clicked 
async function loadSong(card) {
    // autoPlay = true;
    let container = document.querySelector(".songContainer");
    let title = card.querySelector(".title");
    let url = card.dataset.url;
    let currentSongCard = new Audio(url);
    currentSongCard.addEventListener("loadedmetadata", () => {
        container.innerHTML = `
            <div class="currentSong" data-url="${card.dataset.url}">
                <div class="img">
                    <img width="200" src="assets/vinyl-disk-retro-style/35d49684-c1f8-48e9-8ba0-7951bc7e78b8.jpg" alt="disk">
                </div>
                <div class="info p1">
                    ${title.innerHTML}
                </div>
                <div class="volume">
                    <img class="pointer" src="assets/volume.svg" alt="volume">
                    <input class="pointer" type="range" name="volume" id="volume">
                </div>
                <div class="seekBar pointer">
                    <div class="circle pointer"></div>
                </div>
                <div class="songTime">
                    <span class="">${convertToMinutesFromSeconds(currentSongCard.currentTime)}</span>
                    <span class="">${convertToMinutesFromSeconds(currentSongCard.duration)}</span>
                </div>
                <div class="controls">
                    <img src="assets/prev.svg" alt="prev" class="prev">
                    <img src="assets/play.svg" alt="play" class="play">
                    <img src="assets/next.svg" alt="next" class="next">
                </div>
            </div>
        `;
        playSong(url);
        //change volume to prev volume
        if (oldVolume) {
            let volume = document.querySelector("#volume");
            currentSong.volume = oldVolume;
            volume.value = oldVolume * 100;
        }
        currentSong.volume = document.querySelector("#volume").value / 100;
        currentSong.addEventListener("timeupdate", (e) => {
            let song = e.target;
            let circle = document.querySelector(".circle");
            let time = document.querySelector(".songTime").children[0];
            let percentage = ((song.currentTime / song.duration) * 100).toFixed(2);
            circle.style.left = `${percentage}%`;
            time.textContent = `${convertToMinutesFromSeconds(song.currentTime)}`;
            if (song.currentTime === song.duration) {
                document.querySelector(".next").click();
            }
        })
        document.querySelector(".volume").querySelector("img").addEventListener("click", (e) => {
            if (e.target.src.includes("volume")) {
                e.target.src = "assets/mute.svg";
                currentSong.volume = 0;
                document.querySelector("#volume").value = 0;
                oldVolume = currentSong.volume;
            }
            else if (e.target.src.includes("mute")) {
                e.target.src = "assets/volume.svg";
                currentSong.volume = .25;
                document.querySelector("#volume").value = 25;
                oldVolume = currentSong.volume;
            }
        })
        document.querySelector("#volume").addEventListener("click", () => {
            let volume = document.querySelector("#volume");
            currentSong.volume = (volume.value / 100);
            oldVolume = currentSong.volume;
            if (currentSong.volume <= 0) {
                document.querySelector(".volume").querySelector("img").src = "assets/mute.svg";
                console.log(document.querySelector(".volume").querySelector("img"))
            }
            else {
                document.querySelector(".volume").querySelector("img").src = "assets/volume.svg";
                console.log(document.querySelector(".volume").querySelector("img"))
            }
            console.log(currentSong.volume)
        })
        document.querySelector(".seekBar").addEventListener("click", (e) => {
            if (e.target.classList.contains("seekBar")) {
                let percentage = ((e.offsetX / 259) * 100).toFixed(2);
                let circle = document.querySelector(".circle");
                let time = document.querySelector(".songTime").children[0];
                let currentTime = ((percentage / 100) * currentSong.duration);
                circle.style.left = `${percentage}%`;
                currentSong.currentTime = currentTime;
                time.textContent = `${convertToMinutesFromSeconds(currentSong.currentTime)}`;
            }
        })
        //add event listener to play button to play it
        document.querySelector(".controls").addEventListener("click", (e) => {
            if (e.target.src.endsWith("play.svg")) {
                e.target.src = "assets/pause.svg";
                e.target.alt = "pause";
                e.target.classList = "pause";
                currentSong.play();
            }
            else if (e.target.src.endsWith("pause.svg")) {
                e.target.src = "assets/play.svg";
                e.target.alt = "play";
                e.target.classList = "play";
                currentSong.pause();
            }
            else if (e.target.src.endsWith("prev.svg")) {
                if (parseInt(card.id.replace("card", "")) > 0) {
                    autoPlay = true;
                    let prevCard = document.querySelector(`#card${parseInt(card.id.replace("card", "")) - 1}`);
                    loadSong(prevCard);
                }
            }
            else if (e.target.src.endsWith("next.svg")) {
                if (parseInt(card.id.replace("card", "")) < count) {
                    autoPlay = true;
                    let nextCard = document.querySelector(`#card${parseInt(card.id.replace("card", "")) + 1}`);
                    loadSong(nextCard);
                }
            }
        })
        if (autoPlay) {
            document.querySelector(".play").click();
        }
    });
}

//main
async function main(params) {
    await loadPlaylists();

    //add event listener to playlists to load the songs
    document.querySelector(".playlists").addEventListener("click", (e) => {
        if (e.target.tagName === "P") {
            loadSongsOfPlaylist(e.target.textContent);
        }
    })

    //add event listener to songs to load a song
    let currentPlaylist = document.querySelector(".container");
    currentPlaylist.addEventListener("click", (e) => {
        if (e.target.classList.value === "card") {
            console.log(`${e.target} is loading`)
            loadSong(e.target);
        }
    })
    //add event listener to playlists to load songs
    document.querySelector(".favourite").addEventListener("click", loadSongsOfPlaylist);

    function hamburgurDisappear() {
        document.querySelector(".sideBar").style.left = "-100%";
        document.querySelector(".mainScreen").style.width = "100vw";
    }
    function hamburgurAppear() {
        document.querySelector(".sideBar").style.left = "0%";
        document.querySelector(".mainScreen").style.width = "79vw";
    }
    document.querySelector(".menuLogo").addEventListener("click", hamburgurDisappear);
    document.querySelector(".logo").addEventListener("click", hamburgurAppear);
}

main();