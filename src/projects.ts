export type Project = {
  slug: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  credit?: string;
  period: string;
  summary: string;
  question: string;
  method: string;
  outcome: string;
  tools: string[];
  links?: { label: string; url: string }[];
};

// The first three projects appear on the home page.
export const projects: Project[] = [
  {
    slug: 'hunting-bayou',
    title: 'Floodplain change along Hunting Bayou',
    category: 'Flood risk',
    image: 'bayou.webp',
    alt: 'An illustrated aerial view of a winding bayou through a Houston neighborhood.',
    period: 'Jan – May 2025',
    summary:
      'I compared historical terrain and flood maps in Houston. The mapped floodplain in my study area grew by 55% between 1979 and 2024.',
    question:
      'How did the mapped floodplain along Hunting Bayou change between 1979 and 2024, and what lay inside the new boundary?',
    method:
      'I compared historical terrain models and base flood elevations, mapped the areas that fell inside the later floodplain, and checked which buildings and infrastructure were located there.',
    outcome:
      'In the area I studied, the mapped floodplain expanded by 55%. Exposure of high-risk assets and infrastructure rose by 15%. These figures describe the local study area. Changes to flood mapping and terrain can both affect the boundary.',
    tools: ['GIS', 'Terrain analysis', 'Base flood elevations', 'Exposure mapping'],
  },
  {
    slug: 'stormwater-inlets',
    title: 'Locating stormwater inlets with LiDAR',
    category: 'Geospatial AI',
    image: 'lidar.webp',
    alt: 'An illustration of a neighborhood as a color-coded LiDAR point cloud.',
    period: 'Aug – Dec 2024',
    summary:
      'I trained a neural network to find unmapped inlets, then tested how including them changed predictions of street flooding.',
    question:
      'When an inlet is missing from a drainage map, how much does that omission change where a model predicts water will collect?',
    method:
      'I trained a U-Net model to locate likely inlet positions in high-resolution LiDAR terrain data. I then added those candidate inlets to a drainage network in EPA SWMM and simulated surface and pipe flow during design storms.',
    outcome:
      'Including the inferred inlets reduced the simulated length of surface ponding by up to 34% in the scenarios tested. The result measures sensitivity to network mapping. Field surveys are still needed to confirm each inlet location.',
    tools: ['LiDAR', 'U-Net', 'Python', 'EPA SWMM'],
  },
  {
    slug: 'kulekhani-reservoir',
    title: 'Tracking water at Kulekhani Reservoir',
    category: 'Remote sensing',
    image: 'kulekhani.jpg',
    alt: 'The blue waters of Kulekhani Reservoir between wooded hills in Nepal.',
    credit: 'Kulekhani Reservoir, Nepal. Image from the project repository.',
    period: 'Kulekhani, Nepal',
    summary:
      'I compared satellite observations with field records to track seasonal changes in the reservoir’s surface area during the monsoon.',
    question:
      'How can we track a reservoir’s changing shoreline when monsoon clouds obscure optical satellite images?',
    method:
      'I compared monthly water areas from the Landsat-based JRC surface water record with in-situ observations. For a second view, I used Sentinel-1 radar in Google Earth Engine, filtered speckle and applied an intensity threshold to separate water from land.',
    outcome:
      'The optical estimates were less reliable during the monsoon. Radar offers another view of the reservoir during cloudy months. The mapped area shows the extent of the water surface. Estimating stored volume also requires information about the reservoir’s shape and water level.',
    tools: ['Sentinel-1 SAR', 'Google Earth Engine', 'Python', 'JRC Global Surface Water'],
    links: [
      {
        label: 'Radar mapping code',
        url: 'https://github.com/arsonaj27/surface_water_mapping_using_SAR',
      },
      { label: 'Surface water time series', url: 'https://github.com/arsonaj27/surfacewatermapping' },
    ],
  },
  {
    slug: 'flood-hazard-mapping',
    title: 'Checking flood maps against radar',
    category: 'Flood risk',
    image: 'floodplain.webp',
    alt: 'Illustration of a braided river and cultivated floodplain seen from above.',
    period: 'Mar 2022 – Aug 2023',
    summary:
      'I built a flood model from drone surveys and compared its inundation footprint with water visible in Sentinel-1 radar images.',
    question:
      'How closely does a hydraulic model reproduce the footprint of flooding visible from space?',
    method:
      'I built a terrain model with 10 cm grid spacing from drone photography and used it in a coupled 1D and 2D HEC-RAS simulation. I mapped the 100-year flood scenario and used satellite radar to check the modeled flood footprint.',
    outcome:
      'The 100-year scenario covered 157.29 km². In the satellite comparison, the spatial overlap was 79%. This comparison checks where the water reached. Verifying water depth would require additional observations.',
    tools: ['HEC-RAS', 'UAV photogrammetry', 'Sentinel-1 SAR', 'GIS'],
  },
  {
    slug: 'reservoir-operations',
    title: 'Reservoir operations under a changing climate',
    category: 'Water resources',
    image: 'dam.webp',
    alt: 'Illustration of an arch dam storing water in a mountain valley.',
    period: 'May – Nov 2023',
    summary:
      'I modeled how changing inflows and alternative release rules could affect reservoir storage and hydropower generation.',
    question:
      'How do different reservoir operating rules affect water available for power generation as inflows change?',
    method:
      'I calibrated a continuous rainfall–runoff model using nonlinear regression. I then used downscaled CMIP6 projections and seasonal time series modeling to simulate future inflows and compare storage under variations of the standard operating policy.',
    outcome:
      'The rainfall–runoff model achieved an R² of 0.89 and a Nash–Sutcliffe efficiency of 0.85 during calibration. Those metrics describe the fit to historical data. The future storage simulations are scenarios that depend on the climate assumptions and operating rules.',
    tools: ['Python', 'Rainfall–runoff modeling', 'CMIP6', 'SARIMAX'],
    links: [
      {
        label: 'Reservoir simulation notebook',
        url: 'https://github.com/arsonaj27/Reservoir-simulation',
      },
    ],
  },
  {
    slug: 'run-of-river',
    title: 'Design flows for run-of-river hydropower',
    category: 'Water resources',
    image: 'river.webp',
    alt: 'Illustration of whitewater moving between large boulders in a steep mountain gorge.',
    period: 'Jun 2022 – May 2023',
    summary:
      'I used 25 years of river records to estimate how much water could drive a turbine and how large a flood the structures might face.',
    question:
      'Which flows matter when sizing a run-of-river project for daily operation and flood conditions?',
    method:
      'I analyzed 25 years of hydrometeorological records, constructed a flow-duration curve, and used Weibull and Gumbel distributions to estimate the frequency of high flows.',
    outcome:
      'The study identified an operating discharge of 15.76 m³/s and a structural design flood of 850 m³/s. The first value informed day-to-day generation. The second informed hydraulic design for extreme flows.',
    tools: ['Hydrology', 'Flow-duration curves', 'Flood frequency analysis', 'Hydropower'],
  },
];
