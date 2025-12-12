let images = document.getElementById("imgs")

let image = [
    "https://picsum.photos/id/28/1000/500",
    "https://picsum.photos/id/29/1000/500",
    "https://picsum.photos/id/54/1000/500",
    "https://picsum.photos/id/58/1000/500",
    "https://picsum.photos/id/66/1000/500",
]
let count = 0;

function showimage() {
    imgs.src = image[count]

}
showimage()
setInterval(() => {
    count++
    if (count === image.length) 
        count = 0
        showimage()
    
}, 5000)