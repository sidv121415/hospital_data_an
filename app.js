/* ─── DATA ─────────────────────────────────────────────────── */
const DATA = {
  monthly: {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    values: [837,778,850,841,842,833,827,845,801,883,820,843]
  },
  admissionType: {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    elective:  [272,271,271,265,274,290,272,271,254,275,260,267],
    emergency: [283,247,260,298,282,267,273,310,245,312,303,287],
    urgent:    [282,260,319,278,286,276,282,264,302,296,257,289]
  },
  testDist: {
    labels: ["Abnormal","Inconclusive","Normal"],
    values: [3456,3277,3267]
  },
  testByAdmission: {
    labels: ["Elective","Emergency","Urgent"],
    abnormal:      [34.18, 34.36, 35.12],
    inconclusive:  [32.29, 33.38, 32.62],
    normal:        [33.53, 32.25, 32.26]
  },
  genderCondition: {
    labels: ["Arthritis","Asthma","Cancer","Hypertension","Obesity"],
    female: [815,874,887,836,838],
    male:   [835,834,816,852,790]
  },
  losCondition: {
    labels: ["Arthritis","Asthma","Cancer","Diabetes","Hypertension","Obesity"],
    q1:     [9,  8,  8,  8,  8,  8],
    median: [16, 16, 15, 16, 15, 15],
    q3:     [24, 23, 23, 23, 23, 23],
    mean:   [15.99,15.48,15.48,15.57,15.43,15.42]
  },
  abnormalRate: {
    labels: ["Asthma","Hypertension","Obesity","Cancer","Arthritis","Diabetes"],
    values: [36.48,35.66,34.52,33.88,33.64,33.09]
  },
  ageGenderLOS: {
    labels: ["0-18","19-35","36-50","51-65","65+"],
    female: [16.19,15.49,15.62,15.66,15.65],
    male:   [15.32,15.47,15.33,15.36,15.79]
  }
};

/* ─── PALETTE ──────────────────────────────────────────────── */
const C = {
  terracotta: '#C0835A',
  sage:       '#6E9B7B',
  stone:      '#A0A79C',
  blue:       '#8B9DC3',
  sand:       '#C4A882',
  rust:       '#B56B4A',
  mint:       '#5A8A6B',
  bg:         '#F5F3EF',
  border:     '#E4E0D9',
  text:       '#1C1A18',
  muted:      '#7A7570',
};

const alpha = (hex, a) => {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
};

/* ─── GLOBAL CHART DEFAULTS ────────────────────────────────── */
Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = C.muted;
Chart.defaults.plugins.legend.display = false;
Chart.defaults.plugins.tooltip.backgroundColor = '#1C1A18';
Chart.defaults.plugins.tooltip.titleColor = '#FFFFFF';
Chart.defaults.plugins.tooltip.bodyColor = '#D4CFC9';
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.cornerRadius = 8;
Chart.defaults.plugins.tooltip.displayColors = true;
Chart.defaults.plugins.tooltip.boxPadding = 4;

const gridStyle = {
  color: C.border,
  lineWidth: 1,
  drawBorder: false
};

/* ─── HELPER: base scale options ───────────────────────────── */
function baseScale(axis = 'y') {
  return {
    grid: gridStyle,
    ticks: { color: C.muted, maxTicksLimit: 6 },
    border: { display: false }
  };
}

/* ─── 1. MONTHLY ADMISSIONS — smooth area bar ──────────────── */
(function() {
  const ctx = document.getElementById('chartMonthly');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: DATA.monthly.labels,
      datasets: [{
        label: 'Admissions',
        data: DATA.monthly.values,
        backgroundColor: DATA.monthly.values.map((v, i) =>
          v === Math.max(...DATA.monthly.values) ? C.terracotta : alpha(C.terracotta, .45)
        ),
        borderRadius: 6,
        borderSkipped: false,
        barPercentage: .7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          callbacks: {
            title: (items) => items[0].label,
            label: (item) => ` ${item.raw.toLocaleString()} admissions`
          }
        },
        annotation: {}
      },
      scales: {
        x: { ...baseScale('x'), grid: { display: false } },
        y: {
          ...baseScale('y'),
          min: 700,
          ticks: { color: C.muted, callback: v => v.toLocaleString() }
        }
      }
    }
  });
})();

/* ─── 2. ADMISSION TYPE BY MONTH — stacked bar ─────────────── */
(function() {
  const ctx = document.getElementById('chartAdmissionType');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: DATA.admissionType.labels,
      datasets: [
        {
          label: 'Emergency',
          data: DATA.admissionType.emergency,
          backgroundColor: C.terracotta,
          borderRadius: 0,
          stack: 'a'
        },
        {
          label: 'Urgent',
          data: DATA.admissionType.urgent,
          backgroundColor: C.sand,
          stack: 'a'
        },
        {
          label: 'Elective',
          data: DATA.admissionType.elective,
          backgroundColor: C.sage,
          borderRadius: 6,
          borderSkipped: 'bottom',
          stack: 'a'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          align: 'end',
          labels: {
            boxWidth: 10,
            boxHeight: 10,
            borderRadius: 3,
            usePointStyle: false,
            font: { size: 11 },
            color: C.muted
          }
        },
        tooltip: {
          mode: 'index',
          callbacks: {
            label: (item) => ` ${item.dataset.label}: ${item.raw}`
          }
        }
      },
      scales: {
        x: { stacked: true, grid: { display: false }, border: { display: false }, ticks: { color: C.muted } },
        y: { stacked: true, ...baseScale('y') }
      }
    }
  });
})();

/* ─── 3. TEST RESULTS DISTRIBUTION — donut ─────────────────── */
(function() {
  const ctx = document.getElementById('chartTestDist');
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: DATA.testDist.labels,
      datasets: [{
        data: DATA.testDist.values,
        backgroundColor: [C.terracotta, C.stone, C.sage],
        borderColor: '#FFFFFF',
        borderWidth: 3,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        tooltip: {
          callbacks: {
            label: (item) => ` ${item.label}: ${item.raw.toLocaleString()} (${(item.raw/10000*100).toFixed(1)}%)`
          }
        }
      }
    }
  });
})();

/* ─── 4. TEST RESULTS BY ADMISSION TYPE ────────────────────── */
(function() {
  const ctx = document.getElementById('chartTestByAdmission');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: DATA.testByAdmission.labels,
      datasets: [
        {
          label: 'Abnormal',
          data: DATA.testByAdmission.abnormal,
          backgroundColor: C.terracotta,
          borderRadius: 4,
          barPercentage: .8
        },
        {
          label: 'Inconclusive',
          data: DATA.testByAdmission.inconclusive,
          backgroundColor: C.stone,
          borderRadius: 4,
          barPercentage: .8
        },
        {
          label: 'Normal',
          data: DATA.testByAdmission.normal,
          backgroundColor: C.sage,
          borderRadius: 4,
          barPercentage: .8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          align: 'end',
          labels: { boxWidth: 10, boxHeight: 10, font: { size: 11 }, color: C.muted }
        },
        tooltip: {
          callbacks: {
            label: (item) => ` ${item.dataset.label}: ${item.raw.toFixed(1)}%`
          }
        }
      },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { color: C.muted } },
        y: {
          ...baseScale('y'),
          max: 40,
          ticks: { color: C.muted, callback: v => v + '%' }
        }
      }
    }
  });
})();

/* ─── 5. GENDER BY TOP CONDITIONS ──────────────────────────── */
(function() {
  const ctx = document.getElementById('chartGenderCondition');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: DATA.genderCondition.labels,
      datasets: [
        {
          label: 'Female',
          data: DATA.genderCondition.female,
          backgroundColor: C.terracotta,
          borderRadius: 4,
          barPercentage: .8
        },
        {
          label: 'Male',
          data: DATA.genderCondition.male,
          backgroundColor: C.blue,
          borderRadius: 4,
          barPercentage: .8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          align: 'end',
          labels: { boxWidth: 10, boxHeight: 10, font: { size: 11 }, color: C.muted }
        },
        tooltip: {
          callbacks: {
            label: (item) => ` ${item.dataset.label}: ${item.raw.toLocaleString()}`
          }
        }
      },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { color: C.muted } },
        y: { ...baseScale('y'), min: 700 }
      }
    }
  });
})();

/* ─── 6. ABNORMAL TEST RATE — horizontal bar ───────────────── */
(function() {
  const ctx = document.getElementById('chartAbnormalRate');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: DATA.abnormalRate.labels,
      datasets: [{
        label: 'Abnormal Rate (%)',
        data: DATA.abnormalRate.values,
        backgroundColor: DATA.abnormalRate.values.map((v, i) =>
          i === 0 ? C.terracotta : alpha(C.terracotta, .55 - i * .05)
        ),
        borderRadius: 5,
        borderSkipped: 'left',
        barPercentage: .7
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          callbacks: {
            label: (item) => ` ${item.raw.toFixed(1)}% abnormal rate`
          }
        }
      },
      scales: {
        x: {
          ...baseScale('x'),
          min: 30,
          max: 38,
          ticks: { callback: v => v + '%', color: C.muted }
        },
        y: { grid: { display: false }, border: { display: false }, ticks: { color: C.muted } }
      }
    }
  });
})();

/* ─── 7. LENGTH OF STAY BY CONDITION — custom boxplot-style ── */
(function() {
  const ctx = document.getElementById('chartLOS');
  const d = DATA.losCondition;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'IQR (Q1–Q3)',
          data: d.labels.map((_, i) => [d.q1[i], d.q3[i]]),
          backgroundColor: alpha(C.sage, .35),
          borderColor: C.sage,
          borderWidth: 1.5,
          borderRadius: 4,
          barPercentage: .55
        },
        {
          label: 'Mean',
          data: d.mean,
          type: 'line',
          borderColor: C.terracotta,
          backgroundColor: C.terracotta,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointStyle: 'circle',
          borderWidth: 2,
          tension: 0,
          z: 10
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          align: 'end',
          labels: { boxWidth: 10, boxHeight: 10, font: { size: 11 }, color: C.muted }
        },
        tooltip: {
          callbacks: {
            label: (item) => {
              if (Array.isArray(item.raw)) {
                return ` Q1–Q3: ${item.raw[0]}–${item.raw[1]} days`;
              }
              return ` Mean: ${item.raw} days`;
            }
          }
        }
      },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { color: C.muted } },
        y: {
          ...baseScale('y'),
          min: 0,
          max: 30,
          ticks: { callback: v => v + 'd', color: C.muted }
        }
      }
    }
  });
})();

/* ─── 8. AGE GROUP & GENDER LOS ────────────────────────────── */
(function() {
  const ctx = document.getElementById('chartAgeGenderLOS');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: DATA.ageGenderLOS.labels,
      datasets: [
        {
          label: 'Female',
          data: DATA.ageGenderLOS.female,
          backgroundColor: C.terracotta,
          borderRadius: 5,
          barPercentage: .75
        },
        {
          label: 'Male',
          data: DATA.ageGenderLOS.male,
          backgroundColor: C.blue,
          borderRadius: 5,
          barPercentage: .75
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          align: 'end',
          labels: { boxWidth: 10, boxHeight: 10, font: { size: 11 }, color: C.muted }
        },
        tooltip: {
          callbacks: {
            label: (item) => ` ${item.dataset.label}: ${item.raw.toFixed(2)} days`
          }
        }
      },
      scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { color: C.muted } },
        y: {
          ...baseScale('y'),
          min: 14,
          max: 17,
          ticks: { callback: v => v + 'd', color: C.muted }
        }
      }
    }
  });
})();

/* ─── TAB SWITCHING ─────────────────────────────────────────── */
document.getElementById('tabNav').addEventListener('click', e => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;

  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

  btn.classList.add('active');
  const panel = document.getElementById('tab-' + btn.dataset.tab);
  if (panel) {
    panel.classList.add('active');
    // Resize charts inside newly shown panel
    panel.querySelectorAll('canvas').forEach(c => {
      const chart = Chart.getChart(c);
      if (chart) chart.resize();
    });
  }
});
