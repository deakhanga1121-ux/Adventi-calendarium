const suprises = {
    1:{
        text: "Ez egy kis ajándék neked az advent minden napjára! Remélem tetszeni fog.",
        img: "kepek/1.jpg"
    },
    2:{
        text: "Hiányzol!",
        img: "kepek/2.jpg"
    },
    3:{
        text: "Attol, hogy tudod Berlini akcentussal, hogy szeretlek még nem kell használnod is.",
        img:"kepek/3.jpg"
    },
    4:{
        text: "Remélem tetszik Berlin.",
        img:"kepek/4.jpg"
    },
    5:{
        text: "Csinálj sok képet és majd mesélj milyen volt.",
        img:"kepek/5.jpg"
    },
    6:{
        text: "Boldog Mikulást! Jó gyerek voltál idén vagy kaptál virgácsot?",
        img:"kepek/6.jpg"
    },
    7:{
        text: "Milyen szép lenne egy fehér karácsony. Egyszer majd toltsunk el egy karácsonyt ott ahol az van.",
        img:"kepek/7.jpg"
    },
    8:{
        text: "Bárcsak ezt meg tudnánk csinálni.",
        img:"kepek/8.jpg"
    },
    9:{
        text: "Nagyon szeretek veled napfelkeltét, vagy napnyugtát nézni.",
        img:"kepek/9.jpg"
    },
    10:{
        text: "Ezek leszünk mi pár év mulva Pesten. már nagyon várom.",
        img:"kepek/10.jpg"
    },
    11:{
        text: "Nagyon szeretlek! remélem hamarosan találkozunk.",
        img:"kepek/11.jpg"
    },
    12:{
        text: "Ezt a képet majd újra kell alkotni,",
        img:"kepek/12.jpg"
    },
    13:{
        text: "Ma van Luca nap, meg lehet nézni a boszorkányokat.",
        img:"kepek/13.jpg"
    },
    14:{
        text: "Párizs a szerelem városa. Ez is bakancslistás.",
        img:"kepek/14.jpg"
    },
    15:{
        text: "Nyusziiiiiii",
        img:"kepek/15.jpg"
    },
    16:{
        text: "A világot is bejárnám veled, de akár érted is.",
        img:"kepek/16.jpg"
    },
    17:{
        text: "",
        img:"kepek/17.webp"
    },
    18:{
        text: "Remélem meg sok közös szinházazásunk lesz.",
        img:"kepek/18.jpg"
    },
    19:{
        text: "",
        img:"kepek/19.jpg"
    },
    20:{
        text: "Ahol minden kezdődött",
        img:"kepek/20.jpg"
    },
    21:{
        text: "A sakk ahogy mi játszuk.",
        img:"kepek/21.jpg"
    },
    22:{
        text: "Köszönöm a legjobb szülinapi ajándekot",
        img:"kepek/22.jpg"
    },
    23:{
        text: "Just us!",
        img:"kepek/23.jpg"
    },
    24:{
        text: "Boldog karácsonyt!",
        img:"kepek/24.jpg"
    },
}
const calendarContainer = document.getElementById('calendar');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const modalImg = document.getElementById('modal-img');
const closeBtn = document.getElementById('close-btn');

for (let day = 1; day <= 24; day++){
    const door = document.createElement('div');
    door.classList.add('door');
    door.innerText = day;
    door.addEventListener('click', function() {
        openDoor(day, door);
    });
    calendarContainer.appendChild(door);
}
function openDoor(day, doorElement) {
    const today = new Date();
    const currentDay = today.getDate();
    const currentMonth = today.getMonth();
    if (currentMonth !==11 || currentDay < day) {
       alert("Ne csalj Csanád! Én Figyelek.");
        return;
    }
    doorElement.classList.add('open');
    const dayData = suprises[day] || { text: "Boldog Adventet Drága egyetlenem!", img: ""};
    if (dayData.img !==""){
        doorElement.style.backgroundImage = `url('${dayData.img}')`;
        modalImg.src = dayData.img;
        modalImg.style.display = 'inline-block';
    }else{
        modalImg.style.display = 'none';
    }
    modalTitle.innerText = "December " + day + ".";
    modalText.innerText = dayData.text;
    modal.style.display = 'flex';
}
closeBtn.addEventListener('click', function(){
    modal.style.display = 'none';
});