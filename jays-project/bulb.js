const fullday = 17;
const halfday = 6;
const leaveday = 2;
const pageleave = 1.5;
const monthdays = 30;
document.getElementById("btn").addEventListener("click", function dissalary() {
  const salary = document.getElementById("inputsal").value;

  const hday = halfday / 2;
  const totalleaveday = hday + leaveday - pageleave;

  const totalPresent = monthdays - totalleaveday;
  const perdaysal = salary / monthdays;

  console.log(Math.round(perdaysal * totalPresent));
});
