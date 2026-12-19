// Contadores en tiempo real:
// 1. Años, meses y días (contando el día 1 de cada mes) + horas, minutos y segundos vivos desde las 7:21 a. m.
// 2. Cuenta regresiva exacta al segundo para el 25 de diciembre.

export function calculateRelationshipTime(start, now = new Date()) {
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();

  let years = currentYear - start.year;
  let months = currentMonth - start.month;
  let days = currentDay - start.day;

  if (days < 0) {
    months -= 1;
    const prevMonthDays = new Date(currentYear, currentMonth - 1, 0).getDate();
    days += prevMonthDays;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days)
  };
}

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

export function initLiveCounters(siteData) {
  const proposalDate = new Date(siteData.exactProposalISO);
  const birthdayDate = new Date(siteData.birthdayISO);

  const elYears = document.getElementById("count-years");
  const elMonths = document.getElementById("count-months");
  const elDays = document.getElementById("count-days");
  const unitYears = document.getElementById("unit-years");
  const unitMonths = document.getElementById("unit-months");
  const unitDays = document.getElementById("unit-days");
  const elHms = document.getElementById("live-hms");

  const bStatus = document.getElementById("bday-status-label");
  const bDays = document.getElementById("bday-days");
  const bHours = document.getElementById("bday-hours");
  const bMins = document.getElementById("bday-mins");
  const bSecs = document.getElementById("bday-secs");

  const tick = () => {
    const now = new Date();

    // 1. Tiempo juntos (años, meses, días por calendario del día 1)
    const rel = calculateRelationshipTime(siteData.relationshipStartDate, now);
    if (elYears) elYears.textContent = String(rel.years);
    if (elMonths) elMonths.textContent = String(rel.months);
    if (elDays) elDays.textContent = String(rel.days);

    if (unitYears) unitYears.textContent = rel.years === 1 ? "año" : "años";
    if (unitMonths) unitMonths.textContent = rel.months === 1 ? "mes" : "meses";
    if (unitDays) unitDays.textContent = rel.days === 1 ? "día" : "días";

    // Segundero vivo desde las 7:21 a. m. del día actual
    if (elHms) {
      const diffSec = Math.max(0, Math.floor((now.getTime() - proposalDate.getTime()) / 1000));
      const h = Math.floor((diffSec % 86400) / 3600);
      const m = Math.floor((diffSec % 3600) / 60);
      const s = diffSec % 60;
      elHms.textContent = `${pad2(h)}h : ${pad2(m)}m : ${pad2(s)}s`;
    }

    // 2. Cuenta regresiva hacia el 25 de diciembre
    if (bDays && bHours && bMins && bSecs) {
      const remMs = birthdayDate.getTime() - now.getTime();
      if (remMs <= 0) {
        if (bStatus) {
          bStatus.textContent = "¡Hoy es 25 de Diciembre! Feliz cumpleaños y Navidad, mi amor hermosa";
        }
        bDays.textContent = "25";
        bHours.textContent = "12";
        bMins.textContent = "20";
        bSecs.textContent = "26";
      } else {
        const totalSec = Math.floor(remMs / 1000);
        const d = Math.floor(totalSec / 86400);
        const h = Math.floor((totalSec % 86400) / 3600);
        const m = Math.floor((totalSec % 3600) / 60);
        const s = totalSec % 60;

        bDays.textContent = pad2(d);
        bHours.textContent = pad2(h);
        bMins.textContent = pad2(m);
        bSecs.textContent = pad2(s);
      }
    }
  };

  tick();
  setInterval(tick, 1000);
}
