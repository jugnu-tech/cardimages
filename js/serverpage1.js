var imageFile = [];
const imgDiv = document.getElementById("img");
var imageNo = 0;
// server images selection
getFiles();
var imgCount = 0;

function getFiles() {
    document.getElementById('label-img').innerHTML = "Server Select"
    const fileID = document.getElementById("get-files")
    fileID.setAttribute('type','button')
    fileID.addEventListener('click', (e) => {
        getText();
    });
}

function viewImages(fileList) {
    if (!fileList.every(str => str === "")) {
        for (i = 0; i < fileList.length; i++) {
            const newImg = document.createElement("img");
            newImg.setAttribute("id", "img" + (i + 1));
            newImg.setAttribute("alt", "Trulli")
            imgDiv.appendChild(newImg)
            imageNo = i;
            var imgID = document.getElementById("img" + (i + 1));
            imgID.setAttribute("src", "./assets/"+fileList[i]);
        }
    } else {
        alert("No Image File Found");
    }
    
    // messages
    document.getElementById('h2-span').innerText = 'Images Selected ' + fileList.length;
    document.getElementById('h3').innerText = "End Of Images";
    document.getElementById('input-images').style.display = "none";
    document.getElementById('mid-msg').style.display = "none";
}

// Require Server Running 127.0.0.1 
// Create images file names, no path, in the images.txt
// with comma seperated each file
// load all images to /assets folder on server
function getText() {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 ) {
            const resp = this.response
            imageFile = resp.split(",");
            imgCount = imageFile.length;
            viewImages(imageFile);
        }
    }
    xhttp.open("GET", "images.txt", true);
    xhttp.send();
}