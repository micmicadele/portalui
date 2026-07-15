export const countdown_holiday = () => {
  // -- date today
  const today = new Date();

  // -- date for this year christmas
  const cmas = new Date(today.getFullYear(), 11, 25);

  // -- date for the new year
  const nyear = new Date(today.getFullYear() + 1, 0, 1);

  // -- setting format for this year holiday
  if (today.getMonth() == 11 && today.getDate() > 25) {
    cmas.setFullYear(cmas.getFullYear() + 1);
  } else if (today.getMonth() == 0 && today.getDate() > 1) {
    nyear.setFullYear(nyear.getFullYear() + 1);
  }

  // -- to calculate a one day by milliseconds, seconds, minutes and hours
  const one_day = 1000 * 60 * 60 * 24;

  // -- getting how many days before holiday
  let countdown_christmas = Math.ceil(
    (cmas.getTime() - today.getTime()) / one_day
  );
  let countdown_newyear = Math.ceil(
    (nyear.getTime() - today.getTime()) / one_day
  );

  let countdown_text = "";
  let color = "";
  let holiday = "";
  let visibility = "block";

  // -- For Christmas
  if (today.getMonth() >= 8 && today.getDate() <= 25) {
    // -- change color for how close the countdown to christmas
    if (countdown_christmas >= 80) {
      color =
        "animate-text bg-gradient-to-r bg-clip-text text-transparent font-black from-yellow-400 via-amber-500 to-orange-600";
    } else if (countdown_christmas >= 40) {
      color =
        "font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-orange-600 to-amber-400";
    } else if (countdown_christmas >= 1) {
      color =
        "font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-orange-300 to-red-500";
    }

    // -- countdown or greet merry chrismas
    if (countdown_christmas <= 1) {
      if (countdown_timer(today, cmas) == 0) {
        color =
          "font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-red-500 to-red-700";
        countdown_text = "Merry Christmas to all!";
      } else {
        countdown_text =
          countdown_timer(today, cmas) + " hours until Christmas!";
      }
    } else {
      countdown_text =
        countdown_christmas.toString() + " days until Christmas!";
    }

    // -- setting svg name
    holiday = "cmas";
  }
  // -- For New year
  else if (
    (today.getDate() === 1 && today.getMonth() === 0) ||
    (today.getMonth() == 11 && today.getDate() >= 26)
  ) {
    color =
      "font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-blue-300 to-green-700";

    // -- countdown or greet happy new year
    if (countdown_newyear <= 1) {
      if (countdown_timer(today, nyear) == 0) {
        color =
          "font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-green-400 to-blue-800";
        countdown_text = "Happy New Year To All!";
      } else {
        countdown_text =
          countdown_timer(today, nyear) + " hours until New Year!";
      }
    } else {
      countdown_text = countdown_newyear.toString() + " days until New Year!";
    }

    // -- setting svg name
    holiday = "nyear";
  }
  // -- Hidden after holiday
  else {
    visibility = "hidden";
  }

  return { countdown_text, color, visibility, holiday };
};

// -- holiday within a day
const countdown_timer = (today, holiday) => {
  let hours_left = Math.ceil(
    (holiday.getTime() - today.getTime()) / (1000 * 3600)
  );

  return hours_left;
};
