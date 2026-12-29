document.getElementById('bookingForm').addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.getElementById('guestName').value.trim();
  const guests = document.getElementById('guestCount').value;
  const alertBox = document.getElementById('bookingAlert');

  alertBox.textContent = `تم استلام حجزك يا ${name} لعدد (${guests}) أشخاص بنجاح.`;
  alertBox.classList.remove('d-none');

  this.reset();
});
