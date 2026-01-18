function order() {
  var game = document.getElementById("game").value;
  var user = document.getElementById("userid").value;
  var nominal = document.getElementById("nominal").value;

  if (game === "" || user === "" || nominal === "") {
    alert("Lengkapi semua data!");
    return;
  }

  var wa = "6283138534873"; // nomor WA lu (tanpa +)

  var pesan =
    "Halo Admin,%0A" +
    "Saya mau top up:%0A" +
    "Game: " + game + "%0A" +
    "User ID: " + user + "%0A" +
    "Nominal: " + nominal + " Diamond";

  var link = "https://wa.me/" + wa + "?text=" + pesan;

  window.open(link, "_blank");
}