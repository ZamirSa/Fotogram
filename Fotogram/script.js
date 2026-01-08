const dialogRef = document.getElementById("dialog")
let myImgs = [
    "alaska.jpg",
    "anime.jpg",
    "atmosphere.jpg",
    "bird.jpg",
    "hurricane.jpg",
    "lake.jpg",
    "moorente.jpg",
    "sea.jpg",
    "snow-bunting.jpg",
    "snow-leopard-cub.jpg",
    "travel.jpg",
    "winter.jpg"];

/** Öffnet den Dialog. */
function openDialog(i, event) {
    dialogRef.showModal();
    return dialogfiltered(i), logDownWBubblingProtection(event);
}

/** Schließt den Dialog. */
function closeDialog() {
    dialogRef.close();
}

/** stopPropagation */
function logDownWBubblingProtection(event) {
    event.stopPropagation();
}

/** Gibt dem Dialog den dialogcontent zurück */
function dialogfiltered(i) {
    for (let index = 0; index < myImgs.length; index++) {
        let imgTitles = myImgs[i];
        let currentnumber = i + 1 + "/12";
        let nextpage = i + 1;
        let lastpage = i - 1;
        if (nextpage > 12) {
            return dialogfiltered(0);
        } else if (lastpage < -1) {
            return dialogfiltered(11);
        }
        dialogcontent(imgTitles, currentnumber, nextpage, lastpage);
    }
}

/** Der Content vom Dialog */
function dialogcontent(imgTitles, currentnumber, nextpage, lastpage) {
    let dialogRef = document.getElementById("dialog");
    dialogRef.innerHTML = "";
    for (let index = 0; index < myImgs.length; index++) {
        dialogRef.innerHTML = getNotesTemplate(imgTitles, currentnumber, nextpage, lastpage);
    }
}

/** Die Template für den Content */
function getNotesTemplate(imgTitles, currentnumber, nextpage, lastpage) {
    return `        
    <section id="dialogsection" tabindex="-1" onclick="logDownWBubblingProtection(event)" onkeyup="arrowleft(event, ${lastpage}, event), arrowright(event, ${nextpage}, event)">       
    <div>
    <h2 id="dialogTitle">
    ${imgTitles}
    </h2>
    <img src='./img/close.png' onmouseover="this.src='./img/close-hover.png';" onmousedown="this.src='./img/close-pressing.png';" onmouseleave="this.src='./img/close.png';" onclick="closeDialog()" aria-label="close dialog"/>
    </div>
    <img src="./img/${imgTitles}">              
    <nav>
    <img class="imgflip" src='./img/arrow.png' onmouseover="this.src='./img/arrow-hover.png';" onmouseleave="this.src='./img/arrow.png';" onclick="openDialog(${lastpage}, event)"/>
    <p>${currentnumber}</p>
    <img src='./img/arrow.png' onmouseover="this.src='./img/arrow-hover.png';" onmouseleave="this.src='./img/arrow.png';" onclick="openDialog(${nextpage}, event)"/>
    </nav>
    </section> `

}

/** Entertaste */
function enter(event, content) {
    let key = event.key;
    if (key == "Enter") {
        return openDialog(content);
    }
}

/** Pfeiltastelinks */
function arrowleft(event, content) {
    let key = event.key;
    if (key == "ArrowLeft") {
        return openDialog(content);
    }
}

/** Pfeiltasterechts */
function arrowright(event, content) {
    let key = event.key;
    if (key == "ArrowRight") {
        return openDialog(content);
    }
}

/** Fokussiert den Dialog */
function setFocusOnDialog() {
    const elemRef = document.getElementById("dialogsection");
    elemRef.focus();
}