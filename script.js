function copyCard() {
    const card = "5022291574995112";

    navigator.clipboard.writeText(card)
    .then(() => {
        alert("شماره کارت با موفقیت کپی شد.");
    })
    .catch(() => {
        alert("شماره کارت: " + card);
    });
}

// نمایش بزرگ عکس
const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach(img => {
    img.addEventListener("click", function () {

        const viewer = document.createElement("div");
        viewer.style.position = "fixed";
        viewer.style.top = "0";
        viewer.style.left = "0";
        viewer.style.width = "100%";
        viewer.style.height = "100%";
        viewer.style.background = "rgba(0,0,0,0.9)";
        viewer.style.display = "flex";
        viewer.style.alignItems = "center";
        viewer.style.justifyContent = "center";
        viewer.style.zIndex = "9999";

        const image = document.createElement("img");
        image.src = this.src;
        image.style.maxWidth = "95%";
        image.style.maxHeight = "90%";
        image.style.borderRadius = "12px";

        viewer.appendChild(image);

        viewer.onclick = function () {
            viewer.remove();
        };

        document.body.appendChild(viewer);
    });
});
function saveReceipt() {

    let name = document.getElementById("donorName").value;
    let amount = document.getElementById("donorAmount").value;
    let tracking = document.getElementById("trackingCode").value;

    if (name === "" || amount === "" || tracking === "") {
        alert("لطفاً همه اطلاعات را وارد کنید.");
        return;
    }

    document.getElementById("receiptResult").innerHTML =
        "<div style='margin-top:15px;padding:15px;background:#e8f5e9;border-radius:10px'>" +
        "<h3>✅ رسید ثبت شد</h3>" +
        "<p><strong>نام:</strong> " + name + "</p>" +
        "<p><strong>مبلغ:</strong> " + amount + " تومان</p>" +
        "<p><strong>شماره پیگیری:</strong> " + tracking + "</p>" +
        "<p>از کمک شما به ساخت مسجد تقوا سپاسگزاریم. 🌹</p>" +
        "</div>";

}