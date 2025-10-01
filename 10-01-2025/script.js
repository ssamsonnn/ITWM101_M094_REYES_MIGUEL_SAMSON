document.getElementById("getAverage").addEventListener("click", function () {
  const name = document.getElementById("studentName").value.trim();
  const prelim = parseFloat(document.getElementById("prelim").value);
  const midterm = parseFloat(document.getElementById("midterm").value);
  const semiFinal = parseFloat(document.getElementById("semiFinal").value);
  const final = parseFloat(document.getElementById("final").value);

  if (!name || isNaN(prelim) || isNaN(midterm) || isNaN(semiFinal) || isNaN(final)) {
    alert("Please complete all fields.");
    return;
  }

  const average = ((prelim + midterm + semiFinal + final) / 4).toFixed(2);
  const remark = average >= 75 ? "Passed" : "Failed ";

  document.getElementById("result").innerHTML =
    `<p><strong>Student:</strong> ${name}</p>` +
    `<p><strong>Total Average:</strong> ${average}</p>` +
    `<p><strong>Remark:</strong> ${remark}</p>`;

 
  document.getElementById("resultModal").style.display = "block";
});


document.querySelector(".close").addEventListener("click", function () {
  document.getElementById("resultModal").style.display = "none";
});


window.addEventListener("click", function (event) {
  const modal = document.getElementById("resultModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
});


document.getElementById("reset").addEventListener("click", function () {
  document.getElementById("result").innerHTML = "";
  document.getElementById("resultModal").style.display = "none";
});
