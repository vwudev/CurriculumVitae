'use strict';

const BASE = 'https://vwudev.github.io/';
// Chỉ khai báo URL demo đã có trên GitHub Pages. Dự án chạy cục bộ không gắn link giả.
const projects = [
  {
    number: '01', repo: 'solar_galaxy', name: 'Solar Galaxy',
    file: 'solar_galaxy/index.html', status: 'LIVE DEMO',
    description: 'Mô phỏng trực quan hệ Mặt Trời.',
    tech: ['HTML', 'CSS', 'JavaScript'], demo: true
  },
  {
    number: '02', repo: 'converter', name: 'Image Converter',
    file: 'converter/index.html', status: 'LIVE DEMO',
    description: 'Chuyển đổi ảnh JPG, PNG, WEBP ngay trên trình duyệt.',
    tech: ['HTML', 'CSS', 'JavaScript'], demo: true
  },
  {
    number: '03', repo: 'restaurant', name: 'JN&T Restaurant',
    file: 'restaurant/index.html', status: 'LIVE DEMO',
    description: 'Giao diện menu và quét QR đặt bàn.',
    tech: ['HTML', 'CSS', 'Bootstrap'], demo: true
  },
  {
    number: '04', repo: null, name: 'GameShop',
    file: 'local-demo', status: 'LOCAL PROJECT',
    description: 'Website bán game có giỏ hàng. Chạy cục bộ, có thể demo khi phỏng vấn.',
    tech: ['PHP MVC', 'MySQL'], demo: false
  },
  {
    number: '05', repo: null, name: 'Quản lý người chơi',
    file: 'local-demo', status: 'LOCAL PROJECT',
    description: 'Thao tác CRUD và bảng xếp hạng. Chạy cục bộ, có thể demo khi phỏng vấn.',
    tech: ['PHP MVC', 'MySQL'], demo: false
  }
];

const grades = [
  ['Thực tập tốt nghiệp', '9.1'], ['Web 1 – Bootstrap, jQuery', '8.7'],
  ['Thiết kế Website HTML/CSS/JavaScript', '8.5'], ['Quản lý dự án phần mềm', '8.5'],
  ['Lập trình Web PHP và MySQL', '8.3']
];

const projectGrid = document.getElementById('projectGrid');
projectGrid.innerHTML = projects.map(project => {
  const demoUrl = project.demo ? `${BASE}${project.repo}/` : '';
  const tags = project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
  const action = project.demo
    ? `<a class="project-link" href="${demoUrl}" target="_blank" rel="noopener">Mở bản demo <i class="bi bi-arrow-up-right"></i></a><a class="project-link" href="https://github.com/vwudev/${project.repo}" target="_blank" rel="noopener">Source code <i class="bi bi-github"></i></a>`
    : `<span class="project-note"><i class="bi bi-pc-display"></i> Demo khi phỏng vấn</span>`;
  return `<article class="project-card">
    <div class="project-top"><span><i class="bi bi-file-earmark-code"></i> ${project.file}</span><span class="filetype">HTML / PROJECT</span></div>
    <div class="project-body"><span class="project-number">PROJECT_${project.number}</span>
      <div class="project-title-row"><h3>${project.name}</h3><span class="project-status ${project.demo ? '' : 'local'}">● ${project.status}</span></div>
      <p class="project-desc">${project.description}</p><div class="tech-list">${tags}</div>
      <div class="project-actions">${action}</div>
    </div></article>`;
}).join('');

document.getElementById('grades').innerHTML = grades.map(([name, score]) =>
  `<span class="grade">${name}<b>${score}</b></span>`
).join('');
document.getElementById('year').textContent = new Date().getFullYear();
