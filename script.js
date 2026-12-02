// LOVE CURSOR GRAVITY EFFECT

document.addEventListener("DOMContentLoaded", function () {

    document.addEventListener("mousemove", function (e) {

        const heart = document.createElement("span");

        heart.classList.add("love-particle");
        heart.innerHTML = "♥";

        heart.style.left = e.clientX + "px";
        heart.style.top = e.clientY + "px";

        const randomX = Math.random() * 100 - 50;

        heart.style.setProperty("--x", randomX + "px");

        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 1200);

    });

});
