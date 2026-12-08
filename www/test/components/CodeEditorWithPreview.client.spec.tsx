import { afterEach, expect, test } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { EditorView } from '@codemirror/view';
import { MemoryRouter } from 'react-router';
import type { CartesianZoomProps, ZoomAndPanProps } from 'recharts';

import { CodeEditorWithPreview } from '../../src/components/CodeEditorWithPreview';
import { ColorModeProvider } from '../../src/components/color-mode';
import { configuredExampleDefaultState } from '../../src/components/GuideView/ZoomAndPan/ConfiguredExample';
import configuredExampleLevers, {
  migrateConfiguredExampleState,
} from '../../src/components/GuideView/ZoomAndPan/ConfiguredExampleLevers';

const sourceCode = `export default function Example() {
  return <p>Example from react-runner</p>;
}
`;

const editedSourceCode = `export default function Example() {
  return <p>Edited example from react-runner</p>;
}`;

function Example() {
  return <p>Example from the component</p>;
}

function getEditorView(container: HTMLElement): EditorView {
  const content = container.querySelector('.cm-content');
  const view = content instanceof HTMLElement ? EditorView.findFromDOM(content) : null;
  if (view == null) {
    throw new Error('The source code editor is not rendered yet');
  }
  return view;
}

function renderEditor() {
  return render(
    <ColorModeProvider>
      <MemoryRouter>
        <CodeEditorWithPreview Component={Example} sourceCode={sourceCode} stackBlitzTitle="Example" />
      </MemoryRouter>
    </ColorModeProvider>,
  );
}

afterEach(() => {
  cleanup();
  sessionStorage.clear();
});

test('copies the source code from the source code toolbar', async () => {
  // userEvent.setup() installs a clipboard stub that jsdom lacks.
  const user = userEvent.setup();
  renderEditor();

  await user.click(screen.getByRole('button', { name: 'Copy to clipboard' }));

  await waitFor(async () => expect(await navigator.clipboard.readText()).toBe(sourceCode));
});

test('switches to edit mode and runs the code with react-runner', async () => {
  const user = userEvent.setup();
  renderEditor();
  expect(screen.getByText('Example from the component')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Run' })).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Edit' }));

  expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Run' }));

  expect(await screen.findByText('Example from react-runner')).toBeInTheDocument();
  expect(screen.queryByText('Example from the component')).not.toBeInTheDocument();
});

test('copies and runs the edited code', async () => {
  const user = userEvent.setup();
  const { container } = renderEditor();

  await user.click(screen.getByRole('button', { name: 'Edit' }));
  const view = await waitFor(() => getEditorView(container));
  act(() => {
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: editedSourceCode } });
  });

  await user.click(screen.getByRole('button', { name: 'Copy to clipboard' }));
  await waitFor(async () => expect(await navigator.clipboard.readText()).toBe(editedSourceCode));

  await user.click(screen.getByRole('button', { name: 'Run' }));
  expect(await screen.findByText('Edited example from react-runner')).toBeInTheDocument();
  expect(screen.queryByText('Example from react-runner')).not.toBeInTheDocument();
});

test('shows the hook inspector copy button, which does not copy the source code', async () => {
  const user = userEvent.setup();
  renderEditor();

  await user.selectOptions(screen.getByRole('combobox'), 'devtools');

  expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Copy to clipboard' }));

  // No hook value was reported, so there is nothing to copy.
  expect(await navigator.clipboard.readText()).toBe('');
});

function ZoomStatePreview(props: CartesianZoomProps & ZoomAndPanProps) {
  return <output data-testid="zoom-preview">{JSON.stringify(props)}</output>;
}

function renderZoomControls() {
  return render(
    <ColorModeProvider>
      <MemoryRouter>
        <CodeEditorWithPreview
          Component={ZoomStatePreview}
          defaultControlsState={configuredExampleDefaultState}
          levers={configuredExampleLevers}
          migrateControlsState={migrateConfiguredExampleState}
          sourceCode={sourceCode}
          stackBlitzTitle="Recharts zoom and pan configuration"
          defaultTool="controls"
        />
      </MemoryRouter>
    </ColorModeProvider>,
  );
}

const zoomControlsStorageKey = encodeURIComponent('Recharts zoom and pan configuration:levers-v1');

test('restores legacy zoom limits in both controls and preview and saves subsequent changes', () => {
  sessionStorage.setItem(zoomControlsStorageKey, JSON.stringify({ minZoom: 3, maxZoom: 8, wheel: false }));
  const { unmount } = renderZoomControls();

  expect(screen.getByLabelText('zoomLimits.minZoom (chart)')).toHaveValue('3');
  expect(screen.getByLabelText('zoomLimits.maxZoom (chart)')).toHaveValue('8');
  expect(screen.getByLabelText('wheel')).not.toBeChecked();
  expect(JSON.parse(screen.getByTestId('zoom-preview').textContent ?? 'null')).toEqual({
    wheel: false,
    zoomLimits: { minZoom: 3, maxZoom: 8 },
  });

  fireEvent.change(screen.getByLabelText('zoomLimits.minZoom (chart)'), { target: { value: '4' } });
  expect(screen.getByTestId('zoom-preview')).toHaveTextContent('"zoomLimits":{"minZoom":4,"maxZoom":8}');
  expect(JSON.parse(sessionStorage.getItem(zoomControlsStorageKey) ?? 'null')).toEqual({
    wheel: false,
    zoomLimits: { minZoom: 4, maxZoom: 8 },
  });

  unmount();
  renderZoomControls();
  expect(screen.getByLabelText('zoomLimits.minZoom (chart)')).toHaveValue('4');
  expect(screen.getByLabelText('zoomLimits.maxZoom (chart)')).toHaveValue('8');
});

test('restores the legacy panStep control as keyboardPanStep', () => {
  sessionStorage.setItem(zoomControlsStorageKey, JSON.stringify({ panStep: 0.3, wheel: false }));
  renderZoomControls();

  expect(screen.getByLabelText('keyboardPanStep')).toHaveValue('0.3');
  expect(JSON.parse(screen.getByTestId('zoom-preview').textContent ?? 'null')).toEqual({
    wheel: false,
    keyboardPanStep: 0.3,
  });
});

test('preserves nested zoom limits and fills a missing bound from legacy state', () => {
  sessionStorage.setItem(
    zoomControlsStorageKey,
    JSON.stringify({ minZoom: 3, maxZoom: 8, zoomLimits: { minZoom: 5 }, zoomAxis: 'x' }),
  );
  renderZoomControls();

  expect(screen.getByLabelText('zoomLimits.minZoom (chart)')).toHaveValue('5');
  expect(screen.getByLabelText('zoomLimits.maxZoom (chart)')).toHaveValue('8');
  expect(screen.getByTestId('zoom-preview')).toHaveTextContent('"zoomLimits":{"minZoom":5,"maxZoom":8}');
  expect(screen.getByLabelText('zoomAxis (chart)')).toHaveValue('x');
});

test.each([
  [{ minZoom: 3 }, { minZoom: 3 }, '3', '25'],
  [{ maxZoom: 8 }, { maxZoom: 8 }, '1', '8'],
  [{ minZoom: 3, maxZoom: 8, zoomLimits: { minZoom: 4, maxZoom: 9 } }, { minZoom: 4, maxZoom: 9 }, '4', '9'],
  [{ zoomLimits: { minZoom: 4, maxZoom: 9 } }, { minZoom: 4, maxZoom: 9 }, '4', '9'],
])('restores partial or already nested limits from %j', (saved, limits, min, max) => {
  sessionStorage.setItem(zoomControlsStorageKey, JSON.stringify(saved));
  renderZoomControls();

  expect(screen.getByLabelText('zoomLimits.minZoom (chart)')).toHaveValue(min);
  expect(screen.getByLabelText('zoomLimits.maxZoom (chart)')).toHaveValue(max);
  expect(JSON.parse(screen.getByTestId('zoom-preview').textContent ?? 'null')).toEqual({ zoomLimits: limits });
});
