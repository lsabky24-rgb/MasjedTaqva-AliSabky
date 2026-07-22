function sendMessage(){

let input = document.getElementById("userInput");
let message = input.value.toLowerCase();

let answer = "";


if(message.includes("سلام") || message.includes("درود")){
answer = "سلام 🌹 به سایت رسمی مسجد تقوا خوش آمدید. چگونه می‌توانم کمک کنم؟";
}


else if(
message.includes("مسجد") && 
(message.includes("کجاست") || message.includes("آدرس"))
){
answer = "🕌 مسجد تقوا در استان سیستان و بلوچستان، شهرستان بمپور، دهستان خیرآباد، روستای علی‌آباد قرار دارد.";
}


else if(message.includes("سرپرست") || message.includes("مسئول")){
answer = "👤 سرپرست مسجد تقوا: علی سابکی است.";
}


else if(
message.includes("کارت") ||
message.includes("شماره") ||
message.includes("واریز") ||
message.includes("کمک مالی")
){
answer = "💳 شماره کارت مسجد تقوا برای کمک به ساخت مسجد:\n5022291574995112";
}


else if(
message.includes("هدف") ||
message.includes("چرا") ||
message.includes("ساخت مسجد")
){
answer = "🕌 هدف از ساخت مسجد تقوا، ایجاد مکانی برای عبادت خداوند، اقامه نماز، برنامه‌های دینی و خدمت به مردم منطقه است.";
}


else if(
message.includes("عکس") ||
message.includes("تصویر") ||
message.includes("گالری")
){
answer = "📸 تصاویر مراحل ساخت مسجد را می‌توانید در بخش گالری تصاویر سایت مشاهده کنید.";
}


else if(
message.includes("تماس") ||
message.includes("ارتباط")
){
answer = "📞 برای ارتباط با مسجد تقوا می‌توانید از بخش تماس با ما در سایت استفاده کنید.";
}


else if(
message.includes("نماز") ||
message.includes("مراسم")
){
answer = "🕌 برنامه‌های نماز و مراسم مسجد پس از اعلام رسمی در سایت قرار خواهد گرفت.";
}


else if(
message.includes("کمک") ||
message.includes("مشارکت")
){
answer = "🌱 برای مشارکت در ساخت مسجد تقوا می‌توانید از شماره کارت موجود در بخش کمک مالی استفاده کنید.";
}


else if(
message.includes("خدا") ||
message.includes("عبادت")
){
answer = "🤲 مسجد مکانی برای عبادت خداوند، نماز و فعالیت‌های خیرخواهانه است.";
}


else{
answer = "🤖 متوجه سؤال شما نشدم. لطفاً درباره مسجد تقوا، آدرس، کمک مالی، تصاویر یا سرپرست مسجد سؤال کنید.";
}


document.getElementById("chatBox").innerHTML +=
"<p><b>شما:</b> "+input.value+"</p>"+
"<p><b>🤖 ربات:</b> "+answer.replace(/\n/g,"<br>")+"</p>";


input.value="";

}
function openChat(){

let chat = document.getElementById("chatWindow");

if(chat.style.display === "none" || chat.style.display === ""){
    chat.style.display = "block";
}else{
    chat.style.display = "none";
}

}