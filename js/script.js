
// =========================
// TASK 1 - CARD SLIDER
// =========================

const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

if(prevBtn && nextBtn){

    prevBtn.addEventListener("click", () => {
        console.log("Previous Card");
    });

    nextBtn.addEventListener("click", () => {
        console.log("Next Card");
    });

}

// =========================
// TASK 2 - VIDEO SWITCH
// =========================

const videoItems = document.querySelectorAll(".video-item");
const mainVideo = document.getElementById("mainVideo");

videoItems.forEach(item => {

    item.addEventListener("click", () => {

        videoItems.forEach(video => {
            video.classList.remove("active-video");
        });

        item.classList.add("active-video");

        const videoId = item.dataset.video;

        mainVideo.src =
        `https://www.youtube.com/embed/${videoId}`;

    });

});

// =========================
// VIDEO CHAPTERS
// =========================

const chapterList =
document.querySelectorAll("#chapterList li");

chapterList.forEach(chapter => {

    chapter.addEventListener("click", () => {

        const time =
        chapter.dataset.time;

        const activeVideo =
        document.querySelector(".active-video");

        const videoId =
        activeVideo.dataset.video;

        mainVideo.src =
        `https://www.youtube.com/embed/${videoId}?start=${time}`;

    });

});

// =========================
// AUTO CHAPTER GENERATOR
// =========================

const generateBtn =
document.getElementById("generateBtn");

const generatedChapters =
document.getElementById("generatedChapters");

if(generateBtn){

    generateBtn.addEventListener("click", () => {

        const url =
        document.getElementById("youtubeUrl").value;

        if(url.trim() === ""){

            alert("Please enter YouTube URL");
            return;
        }

        generatedChapters.innerHTML = `
            <h4 style="margin-bottom:10px;">
                Generated Chapters
            </h4>

            <ul>
                <li>00:00 - Introduction</li>
                <li>02:00 - Overview</li>
                <li>05:00 - Main Concepts</li>
                <li>08:00 - Examples</li>
                <li>12:00 - Summary</li>
            </ul>
        `;

    });

}

// =========================
// TASK 3 - LEAD FORM
// =========================

const leadModal =
document.getElementById("leadModal");

const closeModal =
document.getElementById("closeModal");

const leadForm =
document.getElementById("leadForm");

// Show popup after 6 seconds

if(leadModal){

    setTimeout(() => {

        leadModal.style.display = "flex";

    }, 6000);

}

// Close Button

if(closeModal){

    closeModal.addEventListener("click", () => {

        leadModal.style.display = "none";

    });

}

// Close on outside click

window.addEventListener("click", (e) => {

    if(e.target === leadModal){

        leadModal.style.display = "none";

    }

});

// Form Submit

if(leadForm){

    leadForm.addEventListener("submit", (e) => {

        e.preventDefault();

        alert("Lead Submitted Successfully!");

        leadModal.style.display = "none";

        leadForm.reset();

    });

}

