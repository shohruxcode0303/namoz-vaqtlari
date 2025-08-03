async function getPrayerTimes() {
    const city = document.getElementById("city").value.trim();
    if (!city) {
      showNotification("Iltimos, shahar nomini kiriting!");
      return;
    }
  
    try {
      const response = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Uzbekistan&method=2`);
      const data = await response.json();
  
      if (data.code !== 200) {
        showNotification("Shahar topilmadi. To‘g‘ri kiriting.");
        return;
      }
  
      const timings = data.data.timings;
  
      document.getElementById("times").innerHTML = `
        <p><strong>Bomdod:</strong> ${timings.Fajr}</p>
        <p><strong>Quyosh:</strong> ${timings.Sunrise}</p>
        <p><strong>Peshin:</strong> ${timings.Dhuhr}</p>
        <p><strong>Asr:</strong> ${timings.Asr}</p>
        <p><strong>Shom:</strong> ${timings.Maghrib}</p>
        <p><strong>Xufton:</strong> ${timings.Isha}</p>
      `;
    } catch (error) {
      showNotification("Internet yoki server bilan muammo.");
      console.error(error);
    }
  }
  
  function showNotification(message) {
    const notification = document.getElementById("notification");
    notification.textContent = message;
    notification.classList.add("show");
  
    setTimeout(() => {
      notification.classList.remove("show");
    }, 3000); // 3 soniyadan keyin yo‘qoladi
  }
  