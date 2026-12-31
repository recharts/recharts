import * as React from 'react';
import { useEffect, useState } from 'react';
import { noop } from '../util/DataUtils';
import { resolveDefaultProps } from '../util/resolveDefaultProps';
import { createEasingFunction, EasingInput } from './easing';
import { useAnimationController } from './useAnimationController';
import { Global } from '../util/Global';
import { usePrefersReducedMotion } from '../util/usePrefersReducedMotion';
import { JavascriptAnimation } from './AnimationHandle';
import { RequestAnimationFrameTimeoutController } from './timeoutController';
import { AnimationController } from './AnimationController';
import { useStableCallback } from './useStableCallback';

type JavascriptAnimateProps = {
  animationId: string;
  animationController?: AnimationController;
  duration?: number;
  begin?: number;
  easing?: EasingInput;
  isActive?: boolean | 'auto';
  canBegin?: boolean;
  onAnimationStart?: () => void;
  onAnimationEnd?: () => void;
  children: (animationElapsedTime: number) => React.ReactNode;
};

const defaultJavascriptAnimateProps = {
  begin: 0,
  duration: 1000,
  easing: 'ease',
  isActive: true,
  canBegin: true,
  onAnimationEnd: () => {},
  onAnimationStart: () => {},
} as const satisfies Partial<JavascriptAnimateProps>;

const from = 0;
const to = 1;

export function JavascriptAnimate(outsideProps: JavascriptAnimateProps) {
  const props = resolveDefaultProps(outsideProps, defaultJavascriptAnimateProps);
  const {
    animationId,
    isActive: isActiveProp,
    canBegin,
    duration,
    easing,
    begin,
    onAnimationEnd,
    onAnimationStart,
    children,
  } = props;

  const prefersReducedMotion = usePrefersReducedMotion();

  const isActive = isActiveProp === 'auto' ? !Global.isSsr && !prefersReducedMotion : isActiveProp;

  const animationController = useAnimationController(props.animationController);
  /*
   * The callbacks are only called by the animation, they do not configure it. Reading them through a stable function
   * means that a new function identity (an inline callback, for example) does not restart a running animation,
   * or replay a finished one.
   */
  const handleAnimationStart = useStableCallback(onAnimationStart);
  const handleAnimationEnd = useStableCallback(onAnimationEnd);
  const [style, setStyle] = useState<number | string>(isActive ? from : to);
  const [prevIsActive, setPrevIsActive] = useState(isActive);
  const [previousId, setPreviousId] = useState(animationId);

  /*
   * Jump to the final state when the animation is switched off. This runs during render
   * and only when isActive changes, so it never queues a same-value state update
   * (which React may answer with an extra render). While inactive we render the final
   * state directly, so a stale mid-animation frame is never shown.
   */
  if (prevIsActive !== isActive) {
    setPrevIsActive(isActive);
    if (!isActive) {
      setStyle(to);
    }
  }

  useEffect(() => {
    const easingFunction = createEasingFunction(easing);

    if (!isActive || !canBegin || easingFunction == null) {
      return noop;
    }

    const timeoutController = new RequestAnimationFrameTimeoutController();

    const animation = new JavascriptAnimation({
      animationId,
      easing: easingFunction,
      animationDuration: duration,
      animationBegin: begin,
      onAnimationStart: handleAnimationStart,
      onAnimationEnd: handleAnimationEnd,
      from,
      to,
    });

    return animationController(timeoutController, animation, setStyle);
  }, [
    animationController,
    animationId,
    isActive,
    canBegin,
    duration,
    easing,
    begin,
    handleAnimationStart,
    handleAnimationEnd,
  ]);

  // Restart the timeline without replacing the rendered children.
  if (previousId !== animationId) {
    setPreviousId(animationId);
    setStyle(isActive ? from : to);
    return null;
  }
  return children(Number(isActive ? style : to));
}
