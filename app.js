const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const express = require('express');

const employees = [
  { name: 'Ana Reyes', position: 'Software Engineer', age: 27, sex: 'Female', monthlySalary: 58000 },
  { name: 'Miguel Santos', position: 'QA Analyst', age: 25, sex: 'Male', monthlySalary: 42000 },
  { name: 'Leah Cruz', position: 'UI Designer', age: 29, sex: 'Female', monthlySalary: 51000 },
  { name: 'Paolo Garcia', position: 'DevOps Engineer', age: 32, sex: 'Male', monthlySalary: 73000 },
  { name: 'Nina Mendoza', position: 'Project Manager', age: 35, sex: 'Female', monthlySalary: 85000 },
  { name: 'Boss K', position: 'Project Manager', age: 30, sex: 'Male', monthlySalary: 165000 },
];

const pesos = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  maximumFractionDigits: 0,
});

// Escape text before placing it inside HTML table cells.
function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

const rows = employees.map((employee) => `
  <tr>
    <th scope="row">${escapeHtml(employee.name)}</th>
    <td>${escapeHtml(employee.position)}</td>
    <td>${escapeHtml(employee.age)}</td>
    <td>${escapeHtml(employee.sex)}</td>
    <td class="text-end text-nowrap">${escapeHtml(pesos.format(employee.monthlySalary))}</td>
  </tr>`).join('');

const template = readFileSync(join(__dirname, 'views', 'index.html'), 'utf8');
const page = template.replace('<!-- employee-rows -->', () => rows);
const app = express();
const port = 3000;

app.get('/', (_request, response) => {
  response.send(page);
});

app.use((_request, response) => {
  response.status(404).type('text').send('Page not found');
});

app.listen(port, '0.0.0.0', (error) => {
  if (error) throw error;
  console.log(`Employee directory available at http://localhost:${port}`);
});
