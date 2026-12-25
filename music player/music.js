const audio = document.getElementById('audio');
const uploadBtn = document.querySelector('.upload-btn');
const fileInput = document.getElementById('audio-upload');
const subtitle = document.querySelector('p');
const coverImage = document.querySelector('.music-image');

const DEFAULT_COVER_IMAGE = "./imgs/music.png";
let currentObjectUrl = null;
let currentCoverUrl = null;

function setCoverImage(picture) {
    if (currentCoverUrl) {
        URL.revokeObjectURL(currentCoverUrl);
        currentCoverUrl = null;
    }

    if (!picture?.data || !picture?.format) {
        coverImage.src = DEFAULT_COVER_IMAGE;
        return;
    }

    const blob = new Blob([new Uint8Array(picture.data)], { type: picture.format });
    currentCoverUrl = URL.createObjectURL(blob);
    coverImage.src = currentCoverUrl;
}

audio.addEventListener("error", () => {
    if (subtitle) {
        subtitle.textContent = "This audio file could not be played. Try a common format like MP3 or WAV.";
    }
});

uploadBtn.addEventListener("click", () => {
    fileInput.click();
});

fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (!file) return;

    fileInput.value = "";

    if (currentObjectUrl) {
        URL.revokeObjectURL(currentObjectUrl);
    }

    currentObjectUrl = URL.createObjectURL(file);
    audio.src = currentObjectUrl;
    audio.load();
    audio.play().catch(() => {
        if (subtitle && !audio.error) {
            subtitle.textContent = `Loaded: ${file.name}. Press play to start.`;
        }
    });

    if (subtitle) {
        subtitle.textContent = `Loaded: ${file.name}`;
    }

    setCoverImage(null);
    window.jsmediatags?.read(file, {
        onSuccess: ({ tags }) => setCoverImage(tags.picture),
        onError: () => setCoverImage(null)
    });
});


