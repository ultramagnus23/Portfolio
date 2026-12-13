// The Research section is its own thing — not buried under Projects.
// Update `part2` as that work progresses. Be honest about its stage.
// Part 1 is genuinely published — link it directly, don't hedge.

export const research = {
  title: "Computational Holography",
  repo: "https://github.com/ultramagnus23/HoloForge",
  // Plain-language framing of the actual research question.
  question:
    "How much can you take away from a hologram (pixels, phase levels, viewing-angle bandwidth) before the reconstruction breaks?",
  premise:
    "HoloForge simulates a phase-only holographic display end to end and degrades it one axis at a time. All results are simulation outputs, with no human observers.",
  part1: {
    title: "Systematic Degradation Analysis in Phase-Only Computational Holography",
    paperUrl:
      "https://preprints.opticaopen.org/articles/preprint/Systematic_Degradation_Analysis_in_Phase-Only_Computational_Holography_A_Simulation_Framework/32874356?file=66233162",
    finding:
      "Phase bit depth matters, and how much depends on the scene. Mean SSIM across five scenes falls from 0.934 at 4 bits to 0.636 at 2 bits and 0.273 at 1 bit.",
  },
  part2: {
    title: "Media-in-the-loop holography",
    note: "Designing photopolymer exposures through a differentiable recording model. In simulation it beats media-blind design in 29 of 30 unslanted grating cells.",
    stageLabel: "Part 2 · in revision · sole author",
  },
  validationNote:
    "My first version reported one easy scene, where 2 bits looked nearly lossless. Testing across five scenes showed it wasn't, and the revised paper says so.",
  methods: [
    {
      name: "Angular-Spectrum propagation",
      detail: "Exact scalar diffraction. How the field actually travels from the SLM plane to the eye.",
      state: "built" as const,
    },
    {
      name: "Gerchberg-Saxton phase retrieval",
      detail: "Iterative alternation between SLM and image planes to design the phase pattern.",
      state: "built" as const,
    },
    {
      name: "Differentiable recording model (PyTorch)",
      detail: "Gradient-based optimisation of the exposure through a model of the photopolymer.",
      state: "built" as const,
    },
  ],
  // Real results pulled from the experiment runner's metrics_summary.csv.
  findings: [
    { axis: "Phase quantization", setting: "4-bit", ssim: 0.934, note: "Mean of five scenes" },
    { axis: "Phase quantization", setting: "2-bit", ssim: 0.636, note: "Mean of five scenes" },
    { axis: "Phase quantization", setting: "1-bit", ssim: 0.273, note: "Mean of five scenes" },
    { axis: "Viewing angle", setting: "25% bandwidth", ssim: 0.972, note: "Low-frequency reference scene only" },
    { axis: "Random phase noise", setting: "σ = 0.3", ssim: 0.994, note: "Low-frequency reference scene only" },
  ],
  params: { wavelength: "532 nm", pixelPitch: "8 µm", distance: "15 cm" },
};
