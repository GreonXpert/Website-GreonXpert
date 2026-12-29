// src/content/scenes.js — default text, icons, images and links: 3D scenes.
// The admin panel (Website → Pages) can change every value here. Add a key and
// it gets an editor automatically (see src/site/manifest.js). Markers: icon:, color:, img:.

const data = {
  toMarkers: { projectLocation: 'Project location' },
  markerElement: { engagementRegion: 'Engagement region' },
  reasonCubeScene: { animationACubeWith: 'Animation: a cube with one reason on each face turns to show the reason you choose' },
  wordSphereScene: { interactiveFrameworkNamesFloating: 'Interactive: framework names floating on a sphere — drag to spin, hover a name to highlight it' },
  reductionBars: { netZero: 'Net zero', scope123: 'Scope 1 · 2 · 3' },
  pathways: { oneEsgDataset: 'One ESG dataset' },
  projectSite: { verificationReady: 'Verification-ready' },
  productSculptureScene: {
    animationScope12: 'Animation: Scope 1, 2 and 3 emission bars stepping down to net zero',
    animationOneEsgDataset: 'Animation: one ESG dataset flowing into several disclosure pathways',
    animationAContourMapped: 'Animation: a contour-mapped project site being scanned, monitored and marked verification-ready',
    },
  convergeScene: { animationScatteredDataPoints: 'Animation: scattered data points converging into one governed sphere' },
  ecosystemScene: { animationTheGreonData: 'Animation: the GreOn data core with three applications orbiting it' },
  connectScene: { animationDataPacketsFlowing: 'Animation: data packets flowing through capture, validate, govern, analyse and act' },
  connectFlowScene: { animationDataFromMeters: 'Animation: data from meters, sensors, ERP files and fleets flows into GreOn, is validated, and feeds a live dashboard' },
  advisoryScene: { animationAGuideMoves: 'Animation: a guide moves up four platforms — assess, plan, deliver, enable' },
  compassScene: { animationACompassNeedle: 'Animation: a compass needle points to the statement you chose' },
  workGlobeScene: { animationAGlobeTurns: 'Animation: a globe turns to show where each selected project is' },
  standardsScene: { animationFrameworksOrbitThe: 'Animation: frameworks orbit the GreOn core, one ring per category' },
  pagesScene: { animationAStackOf: 'Animation: a stack of article pages fanning open' },
  worldMapScene: { animationAWorldMap: 'Animation: a world map with a light beacon at each selected project; it zooms to the project you hover' },
  dotMapScene: { animationADottedWorld: 'Animation: a dotted world map with a pin at each selected project; the pin for the project you hover turns red' },
  honeycombScene: { animationSixHexagonTiles: 'Animation: six hexagon tiles, one per reason, locked around a central GreOn tile' },
};

export default { id: 'scenes', title: '3D scenes', data };
