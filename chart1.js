const ctx = document.getElementById('barchart');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Safari', 'Chrome', 'Firefox', 'Opera', 'Others'],
      datasets: [{
        label: 'Page views by browser',
        data: [12, 19, 5, 2, 3],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });