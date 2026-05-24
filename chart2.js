const ctx2 = document.getElementById('doughnut');

new Chart(ctx2, {
  type: 'doughnut',
  data: {
    labels: ['Safari', 'Chrome', 'Firefox', 'Opera', 'Others'],
    datasets: [{
      label: '# of Votes',
      data: [12, 19, 5, 2, 3],
      borderWidth: 1
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      }
    }
  }
});
