import React from 'react';
import { act, render, waitFor } from '@testing-library/react';
import RevealObserver from '@/components/home/RevealObserver';

type IntersectionCallback = (entries: IntersectionObserverEntry[]) => void;

function setIntersectionObserver(value: unknown) {
  Object.defineProperty(globalThis, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value,
  });
}

describe('RevealObserver', () => {
  const originalIntersectionObserver = globalThis.IntersectionObserver;

  afterEach(() => {
    document.body.innerHTML = '';
    setIntersectionObserver(originalIntersectionObserver);
    jest.restoreAllMocks();
  });

  it('observa elementos existentes y los marca in-view al intersectar', async () => {
    const observe = jest.fn();
    const unobserve = jest.fn();
    const disconnect = jest.fn();
    let callback: IntersectionCallback = () => {};

    class MockIntersectionObserver {
      constructor(cb: IntersectionCallback) {
        callback = cb;
      }
      observe = observe;
      unobserve = unobserve;
      disconnect = disconnect;
      takeRecords = () => [];
      root = null;
      rootMargin = '0px';
      thresholds = [0.1];
    }

    setIntersectionObserver(MockIntersectionObserver);

    const existing = document.createElement('div');
    existing.className = 'reveal';
    existing.textContent = 'Existente';
    document.body.appendChild(existing);

    const { unmount } = render(<RevealObserver />);

    await waitFor(() => expect(observe).toHaveBeenCalledWith(existing));

    act(() => {
      callback([
        { isIntersecting: true, target: existing } as unknown as IntersectionObserverEntry,
      ]);
    });

    expect(existing).toHaveClass('in-view');
    expect(unobserve).toHaveBeenCalledWith(existing);

    unmount();
    expect(disconnect).toHaveBeenCalled();
  });

  it('observa secciones que se montan después del observer', async () => {
    const observe = jest.fn();
    const unobserve = jest.fn();
    let callback: IntersectionCallback = () => {};

    class MockIntersectionObserver {
      constructor(cb: IntersectionCallback) {
        callback = cb;
      }
      observe = observe;
      unobserve = unobserve;
      disconnect = jest.fn();
      takeRecords = () => [];
      root = null;
      rootMargin = '0px';
      thresholds = [0.1];
    }

    setIntersectionObserver(MockIntersectionObserver);

    const { unmount } = render(<RevealObserver />);

    const dynamicSection = document.createElement('article');
    dynamicSection.className = 'reveal';
    dynamicSection.textContent = 'Sección tardía';
    document.body.appendChild(dynamicSection);

    await waitFor(() => expect(observe).toHaveBeenCalledWith(dynamicSection));

    act(() => {
      callback([
        {
          isIntersecting: true,
          target: dynamicSection,
        } as unknown as IntersectionObserverEntry,
      ]);
    });

    expect(dynamicSection).toHaveClass('in-view');
    expect(unobserve).toHaveBeenCalledWith(dynamicSection);
    unmount();
  });

  it('muestra todo el contenido si no hay IntersectionObserver disponible', async () => {
    setIntersectionObserver(undefined);

    const existing = document.createElement('div');
    existing.className = 'reveal-fade';
    existing.textContent = 'Visible sin observer';
    document.body.appendChild(existing);

    render(<RevealObserver />);
    expect(existing).toHaveClass('in-view');

    const dynamicSection = document.createElement('article');
    dynamicSection.className = 'reveal';
    dynamicSection.textContent = 'Visible al montar';
    document.body.appendChild(dynamicSection);

    await waitFor(() => expect(dynamicSection).toHaveClass('in-view'));
  });
});
