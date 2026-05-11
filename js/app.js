if (localStorage.getItem("login") !== "true") {
    window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("modal");
    const btnPlus = document.querySelector(".floating-btn");
    const btnCita = document.querySelector(".btn-cita");
    const closeBtn = document.querySelector(".close");

    if (btnPlus && modal) {
        btnPlus.addEventListener("click", () => {
            modal.style.display = "block";
        });
    }

    if (btnCita && modal) {
        btnCita.addEventListener("click", () => {
            modal.style.display = "block";
        });
    }

    if (closeBtn && modal) {
        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

});