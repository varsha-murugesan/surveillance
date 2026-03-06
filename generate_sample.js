const XLSX = require('xlsx');
const path = require('path');

const data = [
    { Disease: 'Malaria', Year: 2024, Month: 'January', 'Hospital ID': 'HOSP001', 'Age Group': '20-40', Gender: 'Male', Cases: 150, Deaths: 5, Recoveries: 140 },
    { Disease: 'Malaria', Year: 2024, Month: 'January', 'Hospital ID': 'HOSP001', 'Age Group': '20-40', Gender: 'Male', Cases: 10, Deaths: 0, Recoveries: 10 }, // Duplicate ID, same context
    { Disease: 'Typhoid', Year: 2024, Month: 'February', 'Hospital ID': 'HOSP001', 'Age Group': '0-12', Gender: 'Female', Cases: 45, Deaths: 1, Recoveries: 44 },
    { Disease: 'Typhoid', Year: 2024, Month: 'February', 'Hospital ID': 'HOSP001', 'Age Group': '0-12', Gender: 'Female', Cases: 5, Deaths: 0, Recoveries: 5 }  // Another duplicate context
];

const ws = XLSX.utils.json_to_sheet(data);
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, 'Records');

const filePath = path.join(__dirname, 'duplicate_sample_data.xlsx');
XLSX.writeFile(wb, filePath);

console.log('Sample file generated at:', filePath);
