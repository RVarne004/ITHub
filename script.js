document.getElementById('searchInput').addEventListener('input', function () {
  const query = this.value.toLowerCase();
  const sections = document.querySelectorAll('#linksContainer section');
  sections.forEach(section => {
    const links = section.querySelectorAll('li');
    let sectionVisible = false;
    links.forEach(link => {
      const text = link.textContent.toLowerCase();
      if (text.includes(query)) {
        link.style.display = '';
        sectionVisible = true;
      } else {
        link.style.display = 'none';
      }
    });
    section.style.display = sectionVisible ? '' : 'none';
  });
});
