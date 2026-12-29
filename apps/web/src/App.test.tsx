import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';

const { enterVRMock } = vi.hoisted(() => ({
  enterVRMock: vi.fn(),
}));

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }: { children: ReactNode }) => <div data-testid="r3f-canvas">{children}</div>,
}));

vi.mock('@react-three/xr', () => ({
  createXRStore: () => ({
    enterVR: enterVRMock,
  }),
  XR: ({ children }: { children: ReactNode }) => <div data-testid="xr-wrapper">{children}</div>,
}));

vi.mock('./scene/ClassroomScene', () => ({
  ClassroomScene: () => <div data-testid="classroom-scene" />,
}));

import { App } from './App';

describe('App', () => {
  it('renders the VR entry button, hint text, and 3D classroom scene', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: /entrar en vr \(meta quest 2\)/i })).toBeVisible();
    expect(screen.getByText(/arrastra para rotar/i)).toBeVisible();
    expect(screen.getByTestId('r3f-canvas')).toBeInTheDocument();
    expect(screen.getByTestId('xr-wrapper')).toBeInTheDocument();
    expect(screen.getByTestId('classroom-scene')).toBeInTheDocument();
  });

  it('calls xrStore.enterVR when clicking the VR button', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /entrar en vr \(meta quest 2\)/i }));

    expect(enterVRMock).toHaveBeenCalledTimes(1);
  });
});
