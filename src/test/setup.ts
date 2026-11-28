import '@testing-library/jest-dom/vitest'

// jsdom lacks these browser APIs used by our components
class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
}
;(globalThis as unknown as { IntersectionObserver: typeof IO }).IntersectionObserver = IO

if (!window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia
}

window.scrollTo = () => {}

window.HTMLMediaElement.prototype.play = function play() {
  return Promise.resolve()
} as unknown as typeof window.HTMLMediaElement.prototype.play
window.HTMLMediaElement.prototype.pause = () => {}
