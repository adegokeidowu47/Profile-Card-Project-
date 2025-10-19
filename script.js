const profilePicInput = document.getElementById('profile-pic-input');
const profilePicImg = document.getElementById('profile-pic');

profilePicInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    const reader = new FileReader()

    reader.onload = () => {
        profilePicImg.src = reader.result;
    };

    reader.readAsDataURL(file);
});


/* function to update the current time for every 5 minutes*/
const updateTime = () => setInterval(showTime, 5000);

function showTime() {
    let time = Date.now();
    document.getElementById("display-current-time").innerText = `Current time: ${time}`;
    updateTime();
}

showTime();




