var imageFile = [];
const imgDiv = document.getElementById("img");
var imageNo = 0;
getFiles();
var imgCount = imageFile.length;

// get all image files in array
function getFiles() {
    const fileID = document.getElementById("get-files")
    
    fileID.addEventListener('change', (e) => {
        const fileList = e.target.files
        const sizeSelect = (document.getElementById("sizeType").checked) ? "contain":"cover";
        viewImages(fileList,sizeSelect)
    });
}

function viewImages(fileList,sizeType) {
    for (i = 0; i < fileList.length; i++) {
        imageFile[i] = fileList[i].name
        // set image id's element 1..array length
        const newImg = document.createElement("img");
        newImg.setAttribute("id", "img" + (i + 1));
        newImg.setAttribute("alt", "Trulli")
        imgDiv.appendChild(newImg)
        // set image file & path
        imageNo = i;
        var imgID = document.getElementById("img" + (i + 1));
        imgID.setAttribute("src", "./assets/"+imageFile[i]);
        imgID.setAttribute('style',"object-fit:"+sizeType)

    }
    // messages
    document.getElementById('h2-span').innerText = 'Images Selected ' + fileList.length;
    document.getElementById('h3').innerText = "End Of Images";
    document.getElementById('input-images').style.display = "none";
    document.getElementById('mid-msg').style.display = "none";
    imgDiv.classList.add('bg-glass');
}