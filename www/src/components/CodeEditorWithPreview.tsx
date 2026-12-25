import React, { ComponentType, ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import * as ReactDOMScope from 'react-dom';
import * as RechartsScope from 'recharts';
import * as D3ShapeScope from 'd3-shape';
import * as RechartsDevtoolsScope from '@recharts/devtools';
import { RechartsDevtoolsContext, useSessionStorageState } from '@recharts/devtools';
import { LuPencil, LuPlay, LuShare2 } from 'react-icons/lu';
import type { Lever } from './Shared/levers/Levers.tsx';
import { Levers } from './Shared/levers/Levers.tsx';
import { StackBlitzLink } from './Shared/StackBlitzLink';
import { sendEvent } from './analytics';
import { ToolFrame, ToolItem, ToolType } from './Playground/ToolFrame';
import { SourceCodeEditor } from './Playground/SourceCodeEditor';
import { DevToolsPanel } from './Playground/DevToolsPanel';
import { AnnotationsPanel } from './Playground/AnnotationsPanel';
import { CopyButton } from '../utils/CopyButton';
import { ManualAnimationControls, ManualAnimationContext } from './ManualAnimationContext.tsx';

/**
 * Props passed to the previewed component.
 */
type CodeEditorWithPreviewProps<ControlsType> = {
  /**
   * The component to render by default (before any edits).
   */
  Component: ComponentType<ControlsType>;
  defaultControlsState?: ControlsType;
  levers?: ReadonlyArray<Lever<ControlsType>>;
  /** Convert previously saved controls state before rendering the controls and preview. */
  migrateControlsState?: (state: ControlsType) => ControlsType;
  /**
   * The source code of the component.
   */
  sourceCode: string;
  /**
   * The title for the StackBlitz project.
   */
  stackBlitzTitle: string;
  /**
   * Label for analytics tracking.
   */
  analyticsLabel?: string;
  defaultTool?: ToolType;
  defaultToolTab?: string;
};

type PreviewResultProps = {
  Component: ComponentType<any>;
  isEditMode: boolean;
  codeToRun: string | null;
  Runner: any;
  componentProps?: any;
};

const PreviewResult = React.memo(({ Component, isEditMode, codeToRun, Runner, componentProps }: PreviewResultProps) => {
  // If in edit mode and code has been run, use react-runner
  if (isEditMode && codeToRun && Runner) {
    const scope = {
      import: {
        react: React,
        'react-dom': ReactDOMScope,
        recharts: RechartsScope,
        'd3-shape': D3ShapeScope,
        '@recharts/devtools': RechartsDevtoolsScope,
      },
    };

    // Note: react-runner might not easily support passing props to the default export.
    // If codeToRun defines a component that expects props, they might not be passed unless we wrap the runner.
    // For now, controls mainly affect the non-edited component.
    return <Runner code={codeToRun} scope={scope} />;
  }

  // Otherwise, render the actual component (faster, no parsing needed)
  return <Component {...componentProps} />;
});

/**
 * A component that displays a live preview of a React component alongside
 * an editable code editor. Supports lazy-loading of editing features.
 *
 * By default, renders the Component directly (fast, no parsing).
 * When user clicks "Edit", switches to react-runner for live editing.
 */
export function CodeEditorWithPreview<T>({
  Component,
  defaultControlsState,
  levers,
  migrateControlsState,
  sourceCode,
  stackBlitzTitle,
  analyticsLabel,
  defaultTool = 'source',
  defaultToolTab,
}: CodeEditorWithPreviewProps<T>) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedCode, setEditedCode] = useState<string | null>(null);
  const [codeToRun, setCodeToRun] = useState<string | null>(null);
  const [Runner, setRunner] = useState<any>(null);
  const [activeTool, setActiveTool] = useState<ToolType>(defaultTool);
  const controlsStorageKey = encodeURIComponent(`${stackBlitzTitle}:levers-v1`);
  const [savedControlsState, setControlsState] = useSessionStorageState<T | null>(controlsStorageKey, null);
  const controlsState = useMemo(
    () =>
      savedControlsState != null && migrateControlsState != null
        ? migrateControlsState(savedControlsState)
        : savedControlsState,
    [savedControlsState, migrateControlsState],
  );

  // Lazy load react-runner when entering edit mode
  useEffect(() => {
    if (isEditMode && !Runner) {
      import('react-runner').then(module => {
        setRunner(() => module.Runner);
      });
    }
  }, [isEditMode, Runner]);

  const handleEditClick = useCallback(() => {
    sendEvent({
      category: 'Examples',
      action: 'Edit Code',
      label: analyticsLabel,
    });

    setIsEditMode(true);
    setEditedCode(sourceCode);
  }, [analyticsLabel, sourceCode]);

  const handleRunCode = useCallback(() => {
    if (editedCode === sourceCode) {
      sendEvent({
        category: 'Examples',
        action: 'Run Code',
        label: analyticsLabel,
      });
    } else {
      sendEvent({
        category: 'Examples',
        action: 'Run Code - Code Changed',
        label: analyticsLabel,
      });
    }

    setCodeToRun(editedCode);
  }, [analyticsLabel, editedCode, sourceCode]);

  const codeToDisplay = editedCode ?? sourceCode;

  // Actions for the Source tool (Edit/Run buttons)
  const sourceActions: ReactNode[] = useMemo(
    () => [
      <CopyButton key="copy" getValueToCopy={() => codeToDisplay} />,
      isEditMode ? (
        <button key="run" type="button" className="codemirror-toolbar-item" onClick={handleRunCode}>
          <LuPlay />
          <span>Run</span>
        </button>
      ) : (
        <button key="edit" type="button" className="codemirror-toolbar-item" onClick={handleEditClick}>
          <LuPencil />
          <span>Edit</span>
        </button>
      ),
      <StackBlitzLink key="stackblitz-link" code={codeToDisplay} title={stackBlitzTitle}>
        <LuShare2 />
        <span>Open in StackBlitz</span>
      </StackBlitzLink>,
    ],
    [codeToDisplay, handleEditClick, handleRunCode, isEditMode, stackBlitzTitle],
  );

  // Fix for DevTools Copy Button:
  // DevToolsPanel needs to expose the value to the parent if we want the button in the Toolbar.
  /* Rethinking:
     DevToolsPanel captures the value.
     ToolFrame renders actions.
     We need shared state for devToolsValue in this component to pass to CopyButton.
  */
  // Refactor for DevTools Copy State
  const [devToolsValue, setDevToolsValue] = useState<unknown>(undefined);

  const [isManualAnimations, setIsManualAnimations] = useState<boolean>(false);

  // Update tools definition
  const actualTools: ToolItem[] = useMemo(
    () => [
      {
        name: 'source',
        label: 'Source code',
        component: (
          <SourceCodeEditor
            value={codeToDisplay}
            onChange={isEditMode ? setEditedCode : undefined}
            readOnly={!isEditMode}
            className="tsx"
            showCopyButton={false}
          />
        ),
        actions: sourceActions,
      },
      {
        name: 'devtools',
        label: 'Hook inspector',
        component: <DevToolsPanel onValueChange={setDevToolsValue} initialTab={defaultToolTab} />,
        actions: [<CopyButton key="copy-devtools" getValueToCopy={() => devToolsValue} />],
      },
      {
        name: 'annotations',
        label: 'Annotations',
        component: <AnnotationsPanel />,
      },
      {
        name: 'controls',
        label: 'Controls',
        component: (
          <div style={{ padding: '10px', height: '100%', overflow: 'auto' }}>
            {defaultControlsState != null && levers != null && (
              <Levers
                defaultState={defaultControlsState}
                levers={levers}
                onChange={setControlsState}
                state={controlsState}
              />
            )}
            <ManualAnimationControls isManualAnimationEnabled={isManualAnimations} onToggle={setIsManualAnimations} />
          </div>
        ),
      },
    ],
    [
      codeToDisplay,
      controlsState,
      defaultControlsState,
      defaultToolTab,
      devToolsValue,
      isEditMode,
      isManualAnimations,
      levers,
      setControlsState,
      sourceActions,
    ],
  );

  return (
    <RechartsDevtoolsContext>
      <ManualAnimationContext enabled={isManualAnimations}>
        <PreviewResult
          Component={Component}
          isEditMode={isEditMode}
          codeToRun={codeToRun}
          Runner={Runner}
          componentProps={controlsState ?? defaultControlsState}
        />

        <ToolFrame activeTool={activeTool} onToolChange={setActiveTool} tools={actualTools} />
      </ManualAnimationContext>
    </RechartsDevtoolsContext>
  );
}
