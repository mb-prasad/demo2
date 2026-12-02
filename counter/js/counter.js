(function () {
  'use strict';

  // Pure counter logic: state is { value: number }, every function returns a new state.
  function createCounter() {
    return { value: 0 };
  }

  function increment(counter) {
    return { value: counter.value + 1 };
  }

  function reset() {
    return { value: 0 };
  }

  var api = {
    createCounter: createCounter,
    increment: increment,
    reset: reset
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }

  if (typeof document === 'undefined') return;

  var countEl = document.getElementById('count');
  var incrementBtn = document.getElementById('increment');
  var resetBtn = document.getElementById('reset');
  if (!countEl || !incrementBtn || !resetBtn) return;

  var state = api.createCounter();

  function render() {
    countEl.textContent = String(state.value);
  }

  incrementBtn.addEventListener('click', function () {
    state = api.increment(state);
    render();
  });

  resetBtn.addEventListener('click', function () {
    state = api.reset(state);
    render();
  });

  render();
})();
