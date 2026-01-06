function getOrder(patients) {
  return patients.slice() // avoid mutating original array
    .sort((a, b) => {
      if (b.severity !== a.severity) {
        return b.severity - a.severity;
      }
      return timeToMinutes(a.time) - timeToMinutes(b.time);
    })
    .map(patient => patient.name);
}

         function timeToMinutes(time) {
                const [hours, minutes] = time.split(":").map(Number);
                  return hours * 60 + minutes;
}


const patients = [
  { name: "A", time: "10:00", severity: 2 },
  { name: "B", time: "10:05", severity: 5 },
  { name: "C", time: "10:02", severity: 5 }
];


const result = getOrder(patients);
console.log(JSON.stringify(result)); 