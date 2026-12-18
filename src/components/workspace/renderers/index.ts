import type { AlgorithmRendererEntry } from '../types';
import { AStarCanvas, AStarControls } from './AStarRenderer';
import { KMeansCanvas, KMeansControls } from './KMeansRenderer';
import { AprioriCanvas, AprioriControls } from './AprioriRenderer';
import { DBSCANCanvas, DBSCANControls } from './DBSCANRenderer';
import { KNNCanvas, KNNControls } from './KNNRenderer';
import { ForecastingCanvas, ForecastingControls } from './ForecastingRenderer';
import { ARIMACanvas, ARIMAControls } from './ARIMARenderer';
import { HoltWintersCanvas, HoltWintersControls } from './HoltWintersRenderer';
import { TFIDFCanvas, TFIDFControls } from './TFIDFRenderer';
import { SAWCanvas, SAWControls } from './SAWRenderer';
import { TOPSISCanvas, TOPSISControls } from './TOPSISRenderer';
import { CNNCanvas, CNNControls } from './CNNRenderer';
import { ResNet50Canvas, ResNet50Controls } from './ResNet50Renderer';
import { YOLOCanvas, YOLOControls } from './YOLORenderer';
import { SobelCanvas, SobelControls } from './SobelRenderer';
import { ViTCanvas, ViTControls } from './ViTRenderer';

export const ALGORITHM_RENDERERS: Record<string, AlgorithmRendererEntry> = {
  'a-star': {
    Canvas: AStarCanvas,
    Controls: AStarControls,
  },
  'k-means': {
    Canvas: KMeansCanvas,
    Controls: KMeansControls,
  },
  apriori: {
    Canvas: AprioriCanvas,
    Controls: AprioriControls,
  },
  dbscan: {
    Canvas: DBSCANCanvas,
    Controls: DBSCANControls,
  },
  knn: {
    Canvas: KNNCanvas,
    Controls: KNNControls,
  },
  'moving-average': {
    Canvas: ForecastingCanvas,
    Controls: ForecastingControls,
  },
  arima: {
    Canvas: ARIMACanvas,
    Controls: ARIMAControls,
  },
  'holt-winters': {
    Canvas: HoltWintersCanvas,
    Controls: HoltWintersControls,
  },
  tfidf: {
    Canvas: TFIDFCanvas,
    Controls: TFIDFControls,
  },
  saw: {
    Canvas: SAWCanvas,
    Controls: SAWControls,
  },
  topsis: {
    Canvas: TOPSISCanvas,
    Controls: TOPSISControls,
  },
  cnn: {
    Canvas: CNNCanvas,
    Controls: CNNControls,
  },
  'resnet-50': {
    Canvas: ResNet50Canvas,
    Controls: ResNet50Controls,
  },
  yolo: {
    Canvas: YOLOCanvas,
    Controls: YOLOControls,
  },
  'sobel-edge': {
    Canvas: SobelCanvas,
    Controls: SobelControls,
  },
  vit: {
    Canvas: ViTCanvas,
    Controls: ViTControls,
  },
};
