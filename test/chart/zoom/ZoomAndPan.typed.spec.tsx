import * as React from 'react';
import { describe, it } from 'vitest';
import {
  defaultZoomKeyboardBindings,
  defaultZoomPointerBindings,
  defaultZoomTouchBindings,
  defaultZoomWheelBindings,
  ZoomAndPan,
} from '../../../src';

describe('ZoomAndPan binding types', () => {
  it('should accept booleans and complete binding objects', () => {
    return (
      <>
        <ZoomAndPan wheel keyboard={false} />
        <ZoomAndPan
          wheel={{ ...defaultZoomWheelBindings, zoom: [{ reverse: true }] }}
          pointer={{ ...defaultZoomPointerBindings, pan: [] }}
          keyboard={{ ...defaultZoomKeyboardBindings, zoomIn: [{ key: 'z' }] }}
          touch={{ ...defaultZoomTouchBindings, doubleTap: [] }}
        />
        <ZoomAndPan
          keyboard={{
            zoomIn: [{ key: 'z' }],
            zoomOut: [],
            reset: [],
            panLeft: [],
            panRight: [],
            panUp: [],
            panDown: [],
          }}
        />
      </>
    );
  });

  it('should reject a binding object that leaves out an action', () => {
    return (
      <>
        {/* @ts-expect-error TypeScript is correct here - every wheel action must be listed */}
        <ZoomAndPan wheel={{ zoom: [] }} />
        {/* @ts-expect-error TypeScript is correct here - every pointer action must be listed */}
        <ZoomAndPan pointer={{ pan: [] }} />
        {/* @ts-expect-error TypeScript is correct here - every keyboard action must be listed */}
        <ZoomAndPan keyboard={{ zoomIn: [{ key: 'z' }] }} />
        {/* @ts-expect-error TypeScript is correct here - every touch input must be listed */}
        <ZoomAndPan touch={{ doubleTap: [] }} />
      </>
    );
  });
});
