const images = [
    "./image/Post (1).png",
    "./image/Post (2).png",
    "./image/Post (3).png",
    "./image/Post (4).png",
    "./image/Post.png"
];


const titles = [
    "Velvet mix cake",
    "Onion sesset",
    "Chicken Bunch",
    "Velvet stawberry",
    "Spinach cacus"
];


let currentIndex = 0;


const mainImage = document.getElementById("mainImage");

const imageTitle = document.getElementById("imageTitle");

const imageCounter = document.getElementById("imageCounter");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const thumbnails = document.querySelectorAll(".thumbnail");



function updateGallery() {

   
    mainImage.style.opacity = "0";


    setTimeout(() => {

        
        mainImage.src = images[currentIndex];

       
        imageTitle.textContent = titles[currentIndex];

       
        imageCounter.textContent =
            `${currentIndex + 1} / ${images.length}`;


       
        mainImage.style.opacity = "1";

    }, 200);


   

    thumbnails.forEach((thumbnail) => {

        thumbnail.classList.remove("active");

    });


   

    thumbnails[currentIndex].classList.add("active");
}




nextBtn.addEventListener("click", () => {

    currentIndex++;


    if (currentIndex >= images.length) {

        currentIndex = 0;

    }


    updateGallery();

});





prevBtn.addEventListener("click", () => {

    currentIndex--;


    if (currentIndex < 0) {

        currentIndex = images.length - 1;

    }


    updateGallery();

});





thumbnails.forEach((thumbnail) => {

    thumbnail.addEventListener("click", () => {

        currentIndex = Number(
            thumbnail.dataset.index
        );


        updateGallery();

    });

});