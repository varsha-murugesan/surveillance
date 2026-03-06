const xlsx = require('xlsx');
const path = require('path');

const headers = [
    'Disease', 'Hospital', 'Year', 'Month', 'Age Group', 'Gender', 'Cases', 'Recoveries', 'LA Name', 'Specific Ag', 'Location', 'Last Visite', 'Next Appointment Date'
];

const data = [
    {
        'Disease': 'Tuberculosis',
        'Hospital': 'Jayam Hos',
        'Year': 2026,
        'Month': 'January',
        'Age Group': '20-40',
        'Gender': 'Female',
        'Cases': 15,
        'Recoveries': 0,
        'LA Name': 'Trichy',
        'Specific Ag': 38,
        'Location': 'Manapparai',
        'Last Visite': '2026-01-19',
        'Next Appointment Date': '2026-02-03'
    }
];

const wb = xlsx.utils.book_new();
const ws = xlsx.utils.json_to_sheet(data, { header: headers });
xlsx.utils.book_append_sheet(wb, ws, 'Data');

const filePath = path.join(__dirname, 'frontend', 'public', 'sample_template.xlsx');
xlsx.writeFile(wb, filePath);
console.log('Sample template generated at:', filePath);
