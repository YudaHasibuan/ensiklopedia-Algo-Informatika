import type { ComponentType } from 'react';
import type { BaseStepState } from '@/types/algorithm';

export interface RendererCanvasProps<S extends BaseStepState = BaseStepState> {
  step: S;
}

export interface RendererControlsProps<P = unknown> {
  params: P;
  onChangeParams: (next: P) => void;
}

export interface AlgorithmRendererEntry<P = any, S extends BaseStepState = any> {
  Canvas: ComponentType<RendererCanvasProps<S>>;
  Controls?: ComponentType<RendererControlsProps<P>>;
}

