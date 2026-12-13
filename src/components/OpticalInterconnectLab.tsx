import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';

type ArchitectureId = 'pluggable-16t' | 'lpo-32t' | 'cpo-32t' | 'coherent-zr' | 'ocs-fabric';

interface OpticalPreset {
  id: ArchitectureId;
  shortLabel: string;
  name: string;
  modulation: string;
  band: 'O-Band (1310 nm)' | 'C-Band (1550 nm)';
  centerWavelengthNm: number;
  channelCount: number;
  channelSpacingNm: number;
  defaultLaneRateGbps: 200 | 400;
  pjPerBitAt200G: number;
  pjPerBitAt400G: number;
  connectorLossDb: number;
  attenuationDbPerKm: number;
  rxSensitivityDbm: number;
  defaultLaunchDbm: number;
  minLaunchDbm: number;
  maxLaunchDbm: number;
  distanceUnit: 'm' | 'km';
  minDistance: number;
  maxDistance: number;
  defaultDistance: number;
  distanceStep: number;
  frontPanelTbps: number;
  engineeringNote: string;
}

const PRESETS: OpticalPreset[] = [
  {
    id: 'pluggable-16t',
    shortLabel: '1.6T Pluggable DSP',
    name: '1.6T OSFP / QSFP-DD (Retimed IM-DD)',
    modulation: 'PAM4 · 8×200G or 4×400G',
    band: 'O-Band (1310 nm)',
    centerWavelengthNm: 1310,
    channelCount: 8,
    channelSpacingNm: 2.0,
    defaultLaneRateGbps: 200,
    pjPerBitAt200G: 14.5,
    pjPerBitAt400G: 12.2,
    connectorLossDb: 2.1,
    attenuationDbPerKm: 0.35,
    rxSensitivityDbm: -6.8,
    defaultLaunchDbm: 2.5,
    minLaunchDbm: -1.0,
    maxLaunchDbm: 5.0,
    distanceUnit: 'm',
    minDistance: 10,
    maxDistance: 2000,
    defaultDistance: 500,
    distanceStep: 10,
    frontPanelTbps: 51.2,
    engineeringNote:
      'Industry workhorse for scale-out AI leaf-spine fabrics: full DSP retiming delivers strong interoperability and multi-vendor qualification.',
  },
  {
    id: 'lpo-32t',
    shortLabel: '1.6T / 3.2T LPO',
    name: 'Linear-Drive Pluggable Optics (LPO / NPO)',
    modulation: 'Linear PAM4 · Host SerDes EQ',
    band: 'O-Band (1310 nm)',
    centerWavelengthNm: 1310,
    channelCount: 8,
    channelSpacingNm: 2.0,
    defaultLaneRateGbps: 200,
    pjPerBitAt200G: 7.4,
    pjPerBitAt400G: 6.1,
    connectorLossDb: 2.4,
    attenuationDbPerKm: 0.36,
    rxSensitivityDbm: -5.2,
    defaultLaunchDbm: 2.2,
    minLaunchDbm: -1.0,
    maxLaunchDbm: 4.5,
    distanceUnit: 'm',
    minDistance: 10,
    maxDistance: 500,
    defaultDistance: 100,
    distanceStep: 10,
    frontPanelTbps: 51.2,
    engineeringNote:
      'Eliminates the module DSP to cut optical interconnect power ~45–50% and reduce latency, requiring tight co-design with switch host SerDes channels.',
  },
  {
    id: 'cpo-32t',
    shortLabel: '3.2T CPO',
    name: 'Co-Packaged Silicon Photonics Engine (CPO / XPO)',
    modulation: 'Silicon PIC · External Laser Source (ELS)',
    band: 'O-Band (1310 nm)',
    centerWavelengthNm: 1311,
    channelCount: 8,
    channelSpacingNm: 1.6,
    defaultLaneRateGbps: 200,
    pjPerBitAt200G: 5.2,
    pjPerBitAt400G: 4.1,
    connectorLossDb: 3.4,
    attenuationDbPerKm: 0.35,
    rxSensitivityDbm: -4.8,
    defaultLaunchDbm: 4.0,
    minLaunchDbm: 0.0,
    maxLaunchDbm: 7.0,
    distanceUnit: 'm',
    minDistance: 5,
    maxDistance: 500,
    defaultDistance: 100,
    distanceStep: 5,
    frontPanelTbps: 102.4,
    engineeringNote:
      'Brings silicon photonic engines directly onto the switch substrate with field-replaceable External Laser Sources (ELS) to break 102.4T+ shoreline limits.',
  },
  {
    id: 'coherent-zr',
    shortLabel: '800G / 1.6T Coherent',
    name: 'Coherent Pluggable & Embedded (800G–1.6T ZR+)',
    modulation: 'DP-16QAM · Coherent PIC + DSP',
    band: 'C-Band (1550 nm)',
    centerWavelengthNm: 1550,
    channelCount: 10,
    channelSpacingNm: 0.8,
    defaultLaneRateGbps: 400,
    pjPerBitAt200G: 24.0,
    pjPerBitAt400G: 19.5,
    connectorLossDb: 3.2,
    attenuationDbPerKm: 0.21,
    rxSensitivityDbm: -19.5,
    defaultLaunchDbm: 1.0,
    minLaunchDbm: -4.0,
    maxLaunchDbm: 4.0,
    distanceUnit: 'km',
    minDistance: 2,
    maxDistance: 120,
    defaultDistance: 40,
    distanceStep: 2,
    frontPanelTbps: 25.6,
    engineeringNote:
      'Connects distributed AI training campuses across metro and DCI fiber spans with high chromatic dispersion tolerance and DWDM spectral efficiency.',
  },
  {
    id: 'ocs-fabric',
    shortLabel: 'Datacenter OCS',
    name: 'All-Optical Circuit Switching (OCS Spine)',
    modulation: 'Bit-Rate-Agnostic Photonic Mirror / MEMS',
    band: 'O-Band (1310 nm)',
    centerWavelengthNm: 1310,
    channelCount: 8,
    channelSpacingNm: 2.0,
    defaultLaneRateGbps: 400,
    pjPerBitAt200G: 1.4,
    pjPerBitAt400G: 0.9,
    connectorLossDb: 3.8,
    attenuationDbPerKm: 0.35,
    rxSensitivityDbm: -7.5,
    defaultLaunchDbm: 3.0,
    minLaunchDbm: -1.0,
    maxLaunchDbm: 6.0,
    distanceUnit: 'm',
    minDistance: 20,
    maxDistance: 2000,
    defaultDistance: 300,
    distanceStep: 20,
    frontPanelTbps: 102.4,
    engineeringNote:
      'Eliminates O-E-O electrical spine conversions for reconfigurable AI topologies—delivering sub-pJ/bit switching overhead across multiple transceiver generations.',
  },
];

const CLUSTER_SCALES = [4096, 16384, 32768, 65536] as const;

export const OpticalInterconnectLab: React.FC = () => {
  const [presetId, setPresetId] = useState<ArchitectureId>('cpo-32t');
  const activePreset = useMemo(
    () => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0],
    [presetId]
  );

  const [laneRate, setLaneRate] = useState<200 | 400>(activePreset.defaultLaneRateGbps);
  const [distance, setDistance] = useState<number>(activePreset.defaultDistance);
  const [launchPower, setLaunchPower] = useState<number>(activePreset.defaultLaunchDbm);
  const [gpuCount, setGpuCount] = useState<number>(32768);
  const [hoveredChannel, setHoveredChannel] = useState<number | null>(null);

  const handleSelectPreset = (next: OpticalPreset) => {
    setPresetId(next.id);
    setLaneRate(next.defaultLaneRateGbps);
    setDistance(next.defaultDistance);
    setLaunchPower(next.defaultLaunchDbm);
    setHoveredChannel(null);
  };

  const handleReset = () => {
    setLaneRate(activePreset.defaultLaneRateGbps);
    setDistance(activePreset.defaultDistance);
    setLaunchPower(activePreset.defaultLaunchDbm);
    setGpuCount(32768);
  };

  const metrics = useMemo(() => {
    const distanceKm =
      activePreset.distanceUnit === 'km' ? distance : distance / 1000;
    const fiberLossDb = +(distanceKm * activePreset.attenuationDbPerKm).toFixed(2);
    const lanePenaltyDb = laneRate === 400 ? 1.15 : 0;
    const totalLossDb = +(
      activePreset.connectorLossDb +
      fiberLossDb +
      lanePenaltyDb
    ).toFixed(2);
    const rxPowerDbm = +(launchPower - totalLossDb).toFixed(2);
    const linkMarginDb = +(rxPowerDbm - activePreset.rxSensitivityDbm).toFixed(2);

    const pjPerBit =
      laneRate === 400
        ? activePreset.pjPerBitAt400G
        : activePreset.pjPerBitAt200G;

    // 1.6T per GPU optical link bandwidth in modern AI clusters (2x ends = 3.2 Tbps bidirectional optics per GPU rail)
    const totalClusterTbps = (gpuCount * (laneRate === 400 ? 3.2 : 1.6)) / 1000; // Pbps -> convert carefully
    // Energy calculation: (gpuCount * linkRateGbps * 2 ends * pjPerBit) => Watts = Gbps * pJ/bit * 1e-3
    const perGpuGbps = laneRate === 400 ? 3200 : 1600;
    const clusterOpticalWatts = gpuCount * perGpuGbps * 2 * pjPerBit * 1e-3;
    const clusterOpticalMw = +(clusterOpticalWatts / 1e6).toFixed(2);

    const status: 'nominal' | 'tight' | 'exceeded' =
      linkMarginDb >= 2.5 ? 'nominal' : linkMarginDb >= 0 ? 'tight' : 'exceeded';

    const channels = Array.from({ length: activePreset.channelCount }, (_, i) => {
      const offset =
        (i - (activePreset.channelCount - 1) / 2) * activePreset.channelSpacingNm;
      const wavelength = +(activePreset.centerWavelengthNm + offset).toFixed(2);
      // Slight realistic per-channel tilt across spectrum
      const tilt = +((i - activePreset.channelCount / 2) * 0.08).toFixed(2);
      const chRxDbm = +(rxPowerDbm + tilt).toFixed(2);
      return { index: i + 1, wavelength, rxDbm: chRxDbm };
    });

    return {
      fiberLossDb,
      lanePenaltyDb,
      totalLossDb,
      rxPowerDbm,
      linkMarginDb,
      pjPerBit,
      clusterOpticalMw,
      totalClusterPbps: +totalClusterTbps.toFixed(1),
      status,
      channels,
    };
  }, [activePreset, distance, laneRate, launchPower, gpuCount]);

  // SVG Waterfall coordinates (range: -24 dBm to +8 dBm)
  const dbMin = activePreset.id === 'coherent-zr' ? -24 : -10;
  const dbMax = 8;
  const mapY = (db: number) => {
    const clamped = Math.max(dbMin, Math.min(dbMax, db));
    const ratio = (clamped - dbMin) / (dbMax - dbMin);
    return 152 - ratio * 124;
  };

  const wfPoints = [
    { label: 'Tx Launch', db: launchPower },
    { label: 'Coupling', db: +(launchPower - activePreset.connectorLossDb).toFixed(2) },
    {
      label: 'Fiber Span',
      db: +(launchPower - activePreset.connectorLossDb - metrics.fiberLossDb).toFixed(2),
    },
    { label: 'Rx Input', db: metrics.rxPowerDbm },
  ];

  const sensitivityY = mapY(activePreset.rxSensitivityDbm);
  const inspectedChannel =
    hoveredChannel !== null ? metrics.channels[hoveredChannel] : null;

  return (
    <section
      id="lab"
      className="py-20 lg:py-24 border-t border-slate-200 bg-slate-50 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-blue-600">
              Interactive Optical Engineering Workbench
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2">
              AI Interconnect Link-Budget &amp; Energy Explorer.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
              Compare optical power budgets, spectral grids, and megawatt-scale
              energy trade-offs across 1.6T/3.2T pluggables, LPO, CPO, Coherent
              ZR+, and datacenter OCS architectures.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 self-start lg:self-auto px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-400 hover:text-slate-950 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset Calibration
          </button>
        </div>

        {/* Asymmetric Split Scientific Console */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Control & Parameter Column */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* Architecture Selector */}
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Optical Architecture
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2">
                  {PRESETS.map((preset) => {
                    const selected = preset.id === activePreset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                          selected
                            ? 'bg-slate-950 text-white border-slate-950'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400'
                        }`}
                      >
                        <span className="text-xs font-semibold">{preset.shortLabel}</span>
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            selected ? 'text-blue-300' : 'text-slate-500'
                          }`}
                        >
                          {preset.band.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lane Rate Toggle */}
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Optical Lane Rate
                  </p>
                  <span className="text-xs font-mono text-slate-600 tabular-nums">
                    {laneRate}G / λ
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {([200, 400] as const).map((rate) => {
                    const active = laneRate === rate;
                    return (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setLaneRate(rate)}
                        className={`py-2 px-3 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        {rate}G / λ
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fiber Span Slider */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="optical-distance-slider"
                    className="text-xs font-mono uppercase tracking-wider text-slate-500"
                  >
                    Single-Mode Fiber Span
                  </label>
                  <span className="text-xs font-mono font-semibold text-slate-950 tabular-nums">
                    {distance} {activePreset.distanceUnit}
                  </span>
                </div>
                <input
                  id="optical-distance-slider"
                  type="range"
                  min={activePreset.minDistance}
                  max={activePreset.maxDistance}
                  step={activePreset.distanceStep}
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                  className="optical-slider w-full mt-2.5"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1 tabular-nums">
                  <span>
                    {activePreset.minDistance} {activePreset.distanceUnit}
                  </span>
                  <span>
                    {activePreset.maxDistance} {activePreset.distanceUnit}
                  </span>
                </div>
              </div>

              {/* Launch Power Slider */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="optical-launch-slider"
                    className="text-xs font-mono uppercase tracking-wider text-slate-500"
                  >
                    Tx Optical Launch Power
                  </label>
                  <span className="text-xs font-mono font-semibold text-slate-950 tabular-nums">
                    {launchPower > 0 ? `+${launchPower.toFixed(1)}` : launchPower.toFixed(1)} dBm
                  </span>
                </div>
                <input
                  id="optical-launch-slider"
                  type="range"
                  min={activePreset.minLaunchDbm}
                  max={activePreset.maxLaunchDbm}
                  step={0.5}
                  value={launchPower}
                  onChange={(e) => setLaunchPower(Number(e.target.value))}
                  className="optical-slider w-full mt-2.5"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1 tabular-nums">
                  <span>{activePreset.minLaunchDbm.toFixed(1)} dBm</span>
                  <span>+{activePreset.maxLaunchDbm.toFixed(1)} dBm</span>
                </div>
              </div>

              {/* AI Cluster Scale */}
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    AI Cluster Scale
                  </p>
                  <span className="text-xs font-mono text-slate-600 tabular-nums">
                    {(gpuCount / 1024).toFixed(0)}K GPUs
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {CLUSTER_SCALES.map((scale) => {
                    const active = gpuCount === scale;
                    return (
                      <button
                        key={scale}
                        type="button"
                        onClick={() => setGpuCount(scale)}
                        className={`py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer tabular-nums ${
                          active
                            ? 'bg-slate-950 text-white border-slate-950'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        {scale / 1024}K
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Domain Note */}
            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-900">{activePreset.name}</p>
              <p className="text-xs text-slate-600 leading-relaxed mt-1">
                {activePreset.engineeringNote}
              </p>
            </div>
          </div>

          {/* Right Scientific Obsidian Viewport */}
          <div className="lg:col-span-8 rounded-2xl bg-[#07090E] border border-slate-800 text-white p-6 flex flex-col justify-between gap-6">
            {/* Top Calibration Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-blue-400">
                  {activePreset.band} · {activePreset.modulation}
                </p>
                <h3 className="font-display text-xl font-bold text-white mt-0.5">
                  {activePreset.name}
                </h3>
              </div>

              <div className="font-mono text-xs font-semibold">
                {metrics.status === 'nominal' && (
                  <span className="text-emerald-400">● Link Margin Nominal</span>
                )}
                {metrics.status === 'tight' && (
                  <span className="text-amber-400">▲ Link Margin Tight</span>
                )}
                {metrics.status === 'exceeded' && (
                  <span className="text-rose-400">✖ Budget Exceeded</span>
                )}
              </div>
            </div>

            {/* Precision 4-Metric Telemetry Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-xl bg-[#0D121D] border border-slate-800 p-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Energy / Bit
                </p>
                <p className="mt-1.5 flex items-baseline">
                  <span className="font-mono text-2xl font-bold text-white tabular-nums">
                    {metrics.pjPerBit.toFixed(1)}
                  </span>
                  <span className="text-xs font-mono text-slate-400 ml-1.5">pJ/bit</span>
                </p>
              </div>

              <div className="rounded-xl bg-[#0D121D] border border-slate-800 p-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Link Margin
                </p>
                <p className="mt-1.5 flex items-baseline">
                  <span
                    className={`font-mono text-2xl font-bold tabular-nums ${
                      metrics.status === 'nominal'
                        ? 'text-emerald-400'
                        : metrics.status === 'tight'
                          ? 'text-amber-400'
                          : 'text-rose-400'
                    }`}
                  >
                    {metrics.linkMarginDb > 0 ? '+' : ''}
                    {metrics.linkMarginDb.toFixed(2)}
                  </span>
                  <span className="text-xs font-mono text-slate-400 ml-1.5">dB</span>
                </p>
              </div>

              <div className="rounded-xl bg-[#0D121D] border border-slate-800 p-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Cluster Optics
                </p>
                <p className="mt-1.5 flex items-baseline">
                  <span className="font-mono text-2xl font-bold text-blue-400 tabular-nums">
                    {metrics.clusterOpticalMw.toFixed(2)}
                  </span>
                  <span className="text-xs font-mono text-slate-400 ml-1.5">MW</span>
                </p>
              </div>

              <div className="rounded-xl bg-[#0D121D] border border-slate-800 p-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Switch Radix
                </p>
                <p className="mt-1.5 flex items-baseline">
                  <span className="font-mono text-2xl font-bold text-white tabular-nums">
                    {activePreset.frontPanelTbps.toFixed(1)}
                  </span>
                  <span className="text-xs font-mono text-slate-400 ml-1.5">Tbps</span>
                </p>
              </div>
            </div>

            {/* Dual SVG Scientific Visualizations */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {/* Chart 1: Optical Power Budget Waterfall */}
              <div className="rounded-xl bg-[#0D121D] border border-slate-800 p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Optical Power Budget (dBm)
                  </p>
                  <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                    Loss: {metrics.totalLossDb.toFixed(2)} dB
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 180"
                  className="w-full h-44 select-none"
                  role="img"
                  aria-label="Optical link power budget waterfall curve"
                >
                  {/* Horizontal Grid Lines */}
                  {[0.2, 0.45, 0.7, 0.92].map((f, i) => (
                    <line
                      key={i}
                      x1="36"
                      x2="344"
                      y1={24 + f * 124}
                      y2={24 + f * 124}
                      stroke="#1E293B"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Receiver Sensitivity Floor Line */}
                  <line
                    x1="36"
                    x2="344"
                    y1={sensitivityY}
                    y2={sensitivityY}
                    stroke="#F59E0B"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />
                  <text
                    x="342"
                    y={Math.max(18, sensitivityY - 5)}
                    textAnchor="end"
                    fill="#F59E0B"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    Rx Sens {activePreset.rxSensitivityDbm.toFixed(1)} dBm
                  </text>

                  {/* Polyline connecting stages */}
                  <polyline
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="2.5"
                    points={wfPoints
                      .map((pt, idx) => `${58 + idx * 90},${mapY(pt.db)}`)
                      .join(' ')}
                  />

                  {/* Stage Nodes */}
                  {wfPoints.map((pt, idx) => {
                    const cx = 58 + idx * 90;
                    const cy = mapY(pt.db);
                    return (
                      <g key={pt.label}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r="4.5"
                          fill="#07090E"
                          stroke="#60A5FA"
                          strokeWidth="2"
                        />
                        <text
                          x={cx}
                          y={Math.max(16, cy - 10)}
                          textAnchor="middle"
                          fill="#E2E8F0"
                          fontSize="9.5"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {pt.db > 0 ? `+${pt.db.toFixed(1)}` : pt.db.toFixed(1)}
                        </text>
                        <text
                          x={cx}
                          y="172"
                          textAnchor="middle"
                          fill="#94A3B8"
                          fontSize="9"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Chart 2: Multi-Wavelength Optical Carrier Grid */}
              <div className="rounded-xl bg-[#0D121D] border border-slate-800 p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Wavelength Carrier Grid (nm)
                  </p>
                  <span className="text-[11px] font-mono text-blue-400 tabular-nums">
                    {inspectedChannel
                      ? `λ${inspectedChannel.index}: ${inspectedChannel.wavelength} nm · ${inspectedChannel.rxDbm} dBm`
                      : `${metrics.channels.length} λ × ${laneRate}G`}
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 180"
                  className="w-full h-44 cursor-crosshair select-none"
                  role="img"
                  aria-label="Multi-wavelength optical carrier spectrum"
                  onMouseLeave={() => setHoveredChannel(null)}
                >
                  {/* Baseline Noise Floor */}
                  <line
                    x1="20"
                    x2="344"
                    y1="146"
                    y2="146"
                    stroke="#1E293B"
                    strokeWidth="1.5"
                  />

                  {/* Spectral Gaussian-style Carriers */}
                  {metrics.channels.map((ch, idx) => {
                    const step = 304 / Math.max(1, metrics.channels.length - 1);
                    const x = 28 + idx * step;
                    const normalizedHeight = Math.max(
                      28,
                      Math.min(110, 80 + metrics.linkMarginDb * 4.5)
                    );
                    const topY = 146 - normalizedHeight;
                    const isHovered = hoveredChannel === idx;

                    return (
                      <g
                        key={ch.index}
                        onMouseEnter={() => setHoveredChannel(idx)}
                      >
                        {/* Invisible hover hit area */}
                        <rect
                          x={x - 14}
                          y={20}
                          width="28"
                          height="136"
                          fill="transparent"
                        />
                        {/* Spectral lobe path */}
                        <path
                          d={`M ${x - 11} 146 Q ${x - 4} ${topY + 14}, ${x} ${topY} Q ${x + 4} ${topY + 14}, ${x + 11} 146`}
                          fill={
                            isHovered
                              ? 'rgba(59, 130, 246, 0.35)'
                              : 'rgba(37, 99, 235, 0.16)'
                          }
                          stroke={isHovered ? '#93C5FD' : '#3B82F6'}
                          strokeWidth={isHovered ? '2.2' : '1.5'}
                        />
                        <circle
                          cx={x}
                          cy={topY}
                          r={isHovered ? '3.2' : '2'}
                          fill={isHovered ? '#FFFFFF' : '#60A5FA'}
                        />
                        {(idx === 0 ||
                          idx === Math.floor(metrics.channels.length / 2) ||
                          idx === metrics.channels.length - 1) && (
                          <text
                            x={x}
                            y="168"
                            textAnchor="middle"
                            fill="#94A3B8"
                            fontSize="9"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            {ch.wavelength.toFixed(1)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Bottom Summary Footnote */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800 text-xs font-mono text-slate-400">
              <span>
                Coupling {activePreset.connectorLossDb.toFixed(1)} dB · Fiber{' '}
                {metrics.fiberLossDb.toFixed(2)} dB · 400G/λ Penalty{' '}
                {metrics.lanePenaltyDb.toFixed(2)} dB
              </span>
              <span className="text-slate-300 tabular-nums">
                Aggregate AI Cluster Fabric: {metrics.totalClusterPbps} Pbps
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
