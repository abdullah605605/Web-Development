const storageKey = 'a7-registrations';

function getSavedRegistrations() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveRegistrations(registrations) {
  localStorage.setItem(storageKey, JSON.stringify(registrations));
}

const form = document.querySelector('#entry-form');
if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const registrations = getSavedRegistrations();
    const formData = new FormData(form);
    const registration = {};

    for (const [key, value] of formData.entries()) {
      registration[key] = value;
    }

    registration.password = '';
    registration.submittedAt = new Date().toISOString();

    registrations.push(registration);
    saveRegistrations(registrations);

    const status = document.querySelector('#form-status');
    if (status) {
      status.textContent = 'Registration saved successfully.';
    }

    form.reset();
  });
}

const tableRows = document.querySelector('#table-rows');
if (tableRows) {
  const registrations = getSavedRegistrations();

  registrations.forEach(function (registration) {
    const row = document.createElement('tr');
    const columns = tableRows.closest('table').querySelectorAll('thead th[data-field]');

    columns.forEach(function (column) {
      const fieldName = column.dataset.field;
      const cell = document.createElement('td');

      if (fieldName === 'password') {
        cell.textContent = '';
      } else {
        cell.textContent = registration[fieldName] || '';
      }

      row.appendChild(cell);
    });

    tableRows.appendChild(row);
  });

  const clearButton = document.querySelector('#clear-table');
  if (clearButton) {
    clearButton.addEventListener('click', function () {
      localStorage.removeItem(storageKey);
      tableRows.innerHTML = '';

      const status = document.querySelector('#table-status');
      if (status) {
        status.textContent = 'Saved registrations cleared.';
      }
    });
  }
}
