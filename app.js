const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const repeatButton = document.getElementById("repeat");
const shuffleButton = document.getElementById("shuffle");
const audio = document.getElementById("audio");
const songİmage = document.getElementById("song-image");
const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");
const pauseButton = document.getElementById("pause");
const playButton = document.getElementById("play");
const playListButton = document.getElementById("playlist");

const maxDuration = document.getElementById("max-duration");
const currenTimeRef = document.getElementById("current-time");

const progressBar = document.getElementById("progress-bar");
const playListContainer = document.getElementById("playlist-container");
const closeButton = document.getElementById("close-button");
const playListSongs = document.getElementById("playlist-songs");

const currentProgress = document.getElementById("current-progress");

// !Sıra
let index;

// !Döngü
let loop = true;

// !Şarkılar

const songsList = [
  {
    name: "Odam Kireç Tutmutor",
    link: "assest/Ahmet Kaya   Odam kireç tutmuyor.mp3",
    artist: "Ahmet Kaya",
    image: "assest/ahmet kaya.jpg",
  },
  {
    name: "Gül Pembe",
    link: "assest/Barış Manço - Gülpembe.mp3",
    artist: "Barış Manço",
    image: "assest/barış manço.jpg",
  },
  {
    name: "Saygımdan",
    link: "assest/Bengü - Saygımdan.mp3",
    artist: "Bengü",
    image: "assest/bengü.jpg",
  },
  {
    name: "Ben Ne Yangınlar Gördüm",
    link: "assest/Ebru Yaşar - Ben Ne Yangınlar Gördüm.mp3",
    artist: "Ebru Yaşar",
    image: "assest/ebrı yaşar.jpg",
  },
  {
    name: "Evin",
    link: "assest/Mem ARARAT - Evîn.mp3",
    artist: "Mem Ararat",
    image: "assest/mem ararat.jpg",
  },
  {
    name:"Secret Superstar",
    link:"assest/Nachdi Phira - Full Audio  Secret Superstar  Aamir Khan  Zaira Wasim  Amit Trivedi  Kausar.mp3",
    artist:"Nachdi Phira",
    image:"assest/secretsuperstar.avif"
  },
  {
    name:"Neyleyim İstanbulu",
    link:"assest/Neyleyim İstanbulu.mp3",
    artist:"Murat Dalkiliç",
    image:"assest/74285021-1614-43cd-9f6f-58762b26f6d6.avif"
  }
];




// ZAman Formatlama

const timeFormatter = (timeInput) => {
    let minute = Math.floor(timeInput / 60)
    minute = minute < 10 ? "0"+minute : minute
    let second = Math.floor(timeInput % 60)
    second = second < 10 ? "0"+second : second 
    return `${minute}:${second}`
}



// Şarkıyı Ata

const setSong = (arrayIndex) => {
  console.log(arrayIndex);

  let { name, link, artist, image } = songsList[arrayIndex];

  audio.src = link;
  songName.innerHTML = name;
  songArtist.innerHTML = artist;
  songİmage.src = image;

audio.onloadeddata = () => {
    maxDuration.innerText = timeFormatter(audio.duration)
}

  playAudio()
  playListContainer.classList.add("hide")
};


// şarkı listesi aç

playListButton.addEventListener("click",() => {
    playListContainer.classList.remove("hide")
})

// Şarkı listesi kapat 

closeButton.addEventListener("click",() =>{
    playListContainer.classList.add("hide")
})



// Süre İlerledikçe Zaman Göstergesi

audio.addEventListener("timeupdate",() => {
    currenTimeRef.innerText = timeFormatter(audio.currentTime)

    let value = (audio.currentTime / audio.duration.toFixed(3)) * 100 + "%"
    currentProgress.style.width = value
})

// ZAmanı ileri veyaGeri Alma 

progressBar.addEventListener("click",(event) => {
    let coordStart = progressBar.getBoundingClientRect().left

    let coordEnd = event.clientX

    let progress = (coordEnd - coordStart) / progressBar.offsetWidth

    currentProgress.style.width = progress * 100 + "%"
    audio.currentTime = progress * audio.duration

    playAudio()
})


// Sarkı bittiğinde bir sonrakine geçme

audio.onended = () => {
    nextSong()
}





const playAudio = () =>{
    audio.play()

    playButton.classList.add("hide")
    pauseButton.classList.remove("hide")
}
const pauseAudio = () => {
    audio.pause()
    playButton.classList.remove("hide")
    pauseButton.classList.add("hide")
}


// sıradaki şarkı
const nextSong = () => {
    if (loop) {
        if (index== (songsList.length - 1)) {
            index=0
            
        }else{
            index = index + 1
        }
        
    }else{
        let randIndex = Math.floor(Math.random() * songsList.length)
        index = randIndex
    }
    setSong(index)
}

//Önceki Şarkıya Git

const previousSong = () => {
    if (index>0) {
        index = index - 1 
    }else{
        index = songsList.length - 1
    }
    setSong(index)
}



// Ekran İlk Yüklendiğinde

window.onload = () => {
    index=0
    setSong(index)
    pauseAudio()
    initializePlayList()
}

// Şarkı listesi Oluştur
const initializePlayList = () =>
{
    for (const i in songsList){
        playListSongs.innerHTML +=
        `<li class="playlistSong"
        onclick="setSong(${i})">
        <div class="playlist-image-container">
        <img src="${songsList[i].image}"/>
        </div>
        <div class="playlist-song-details">
        <span id="playlist-song-name">
        ${songsList[i].name}
        </span>
        <span id="playlist-song-artist-album">
        ${songsList[i].artist}
        </span>

        </div>
        </li>`
    }
}


// Döngü Butonuna Tıklanıldığında

repeatButton.addEventListener("click", () =>{
    if(repeatButton.classList.contains("active")){
        repeatButton.classList.remove("active")
        loop = false
    }else {
        repeatButton.classList.add("active")
        loop = true
    }
} )

// karıştırıcı tıklanılırsa 

shuffleButton.addEventListener("click", () =>{
    if(shuffleButton.classList.contains("active")){
        shuffleButton.classList.remove("active")
        loop = true
    }else {
        shuffleButton.classList.add("active")
        loop = false
    }
} )



// şarkıyı durdurma

pauseButton.addEventListener("click",pauseAudio)


// şarkıyı oynatma 

playButton.addEventListener("click",playAudio)

// Sarkıyı ileri alma

nextButton.addEventListener("click",nextSong)

// Önceki Şarkıya git

prevButton.addEventListener("click",previousSong)