let name = "Sardar";
let engMarks = 80;
let mathMarks = 70;
let scienceMarks = 68;

engMarks = Number(engMarks);
mathMarks = Number(mathMarks);
scienceMarks = Number(scienceMarks);

let result = engMarks + mathMarks + scienceMarks;
let avg = result / 3;

// total marks

alert(
  " Name ===>  " +
    name +
    "\n English Marks ===> " +
    engMarks++ +
    "\n Math Marks ===> " +
    --mathMarks +
    "\n Science Marks ===> " +
    scienceMarks +
    "\n Total Marks ===> " +
    (engMarks + mathMarks + scienceMarks) +
    "\n Average ===>" +
    Math.round(avg) +
    "\n Bonus Mark To English ===> " +
    "1" +
    "\n Deduct Mark From Science ===> " +
    "1"
);


if (avg >= 50) {
    alert("Average is more than 50 (Pass)") }
else {
    alert("average is less than 50 (Fail)")
}

if (result = 300 ) {
    alert("pass")
}
else {
    alert("fail")
}