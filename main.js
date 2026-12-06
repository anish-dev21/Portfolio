const navigation = document.querySelector('nav[aria-label="Portfolio"]');
const links = [...navigation.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const header = document.querySelector('.site-header');
let observer;

function highlightCurrentSection() {
  const readingLine = header.getBoundingClientRect().bottom + 24;
  let active = sections.findLastIndex(section => section.getBoundingClientRect().top <= readingLine);
  const viewportBottom = window.scrollY + document.documentElement.clientHeight;
  if (viewportBottom >= document.documentElement.scrollHeight - 2) {
    active = sections.length - 1;
  }

  links.forEach((link, index) => {
    if (index === active) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  if (active >= 0) {
    const link = links[active].getBoundingClientRect();
    const bounds = navigation.getBoundingClientRect();
    if (link.left < bounds.left || link.right > bounds.right) {
      navigation.scrollLeft += link.left - bounds.left - (bounds.width - link.width) / 2;
    }
  }
}

function observeSections() {
  observer?.disconnect();
  const readingLine = Math.ceil(header.getBoundingClientRect().bottom) + 24;
  const bottomInset = Math.max(0, document.documentElement.clientHeight - readingLine - 1);
  observer = new IntersectionObserver(highlightCurrentSection, {
    rootMargin: `-${readingLine}px 0px -${bottomInset}px 0px`,
  });
  sections.forEach(section => observer.observe(section));
  highlightCurrentSection();
}

window.addEventListener('resize', observeSections);
window.addEventListener('scroll', () => {
  const atBottom = window.scrollY + document.documentElement.clientHeight >= document.documentElement.scrollHeight - 2;
  if (atBottom || links.at(-1).hasAttribute('aria-current')) highlightCurrentSection();
}, { passive: true });
observeSections();
