const introHeading = document.getElementById('intro_heading');
const headerHeading = document.getElementById('header_heading');
var close = document.getElementById('myClose');
var modal = document.getElementById('myModal');
var button = document.getElementById('myButton');
var modalContent = document.getElementById('modalContent');

introHeading.addEventListener('click', function() {
    introHeading.style.color = '#22cf07'
});

headerHeading.addEventListener('mouseenter', function() {
    headerHeading.style.fontSize = '60px';
});

headerHeading.addEventListener('mouseleave', function() {
    headerHeading.style.fontSize = '48px';
});

const projectsdata = [
    { title: "Думаем", image: "resources/Photo1.png" },
    { title: "Думаем", image: "resources/Photo2.jpg" },
    { title: "Думаем", image: "resources/Photo3.jpg" },
    { title: "Думаем", image: "resources/Photo4.jpg" },
]

button.onclick = function() {
    modal.style.display = "block";
    setTimeout(opacity1, 100);
}

close.onclick = function() {
    setTimeout(opacity0, 100);
}

function opacity1() {
    modalContent.style.opacity = "1";
}

function none() {
    modal.style.display = "none"
}

function opacity0() {
    modalContent.style.opacity = "0";
    setTimeout(none, 700)
}