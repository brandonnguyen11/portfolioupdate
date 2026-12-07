window.GALLERY = {
pipes: [
  { name: "Basketball player (crowded photo, eight people detected)", note: "The detector finds every person, ranks them by confidence, size, centrality and nearness, and the main subject is cut out with the ball he carries merged in.", steps: [
    { f: "ai_wemby_rgb.jpg", t: "Input photo", c: "EXIF-corrected, longest side capped at 2048 px." },
    { f: "ai_wemby_depth_vis.jpg", t: "Depth Anything V2", c: "Relative inverse depth, exported as a 16-bit PNG. About 156 ms on the GPU." },
    { f: "ai_wemby_people.jpg", t: "Instance labels", c: "RT-DETR v2 boxes + SAM 2.1 masks; white is the top-ranked subject." },
    { f: "ai_wemby_mask.jpg", t: "Subject matte", c: "Main subject only, with the carried ball merged in." },
    { f: "ai_wemby_albedo.jpg", t: "Shading-free albedo", c: "Retinex-style decomposition removes the arena lighting so the world's sun can relight him." },
    { f: "old_subject_wemby_4views.jpg", t: "Solid 3D subject", c: "Closed mesh standing in Versailles, seen from four sides. TripoSR fills in the back the camera never saw." } ] },
  { name: "Apple (single object, clean background)", note: "Clean edges give a near-perfect matte; TripoSR rebuilds the whole fruit at about 196k triangles.", steps: [
    { f: "ai_Red_Apple_rgb.jpg", t: "Input photo", c: "" },
    { f: "ai_Red_Apple_depth_vis.jpg", t: "Depth", c: "Bright is near. Note the stem dimple." },
    { f: "ai_Red_Apple_mask.jpg", t: "Matte", c: "One subject, labelled apple at 0.96 confidence." },
    { f: "ai_Red_Apple_albedo.jpg", t: "Albedo", c: "Studio highlight flattened." },
    { f: "old_full3d_apple.jpg", t: "Full-3D views", c: "Front, side and back of the completed apple." },
    { f: "subject_apple_beach.jpg", t: "Placed in the world", c: "On the beach pier, lit by the beach sun." } ] },
  { name: "Motorbike (depth-guided fallback)", note: "No subject class was detected, so the matte comes from GrabCut seeded by depth saliency: depth minus each row's background level, so floor and wall cancel out.", steps: [
    { f: "ai_biker_rgb.jpg", t: "Input photo", c: "" },
    { f: "ai_biker_depth_vis.jpg", t: "Depth", c: "Spokes and the stand resolve cleanly." },
    { f: "ai_biker_mask.jpg", t: "Depth-seeded matte", c: "GrabCut + connected-component cleanup." },
    { f: "ai_biker_albedo.jpg", t: "Albedo", c: "" },
    { f: "old_v3_photo_in_world.jpg", t: "Placed in Versailles", c: "Solidified 2.5D mesh: back inflated along camera rays and side walls stitched, so it is watertight." },
    { f: "old_subject_wemby_matte.jpg", t: "Matte debug view", c: "Photo, chosen matte and colour-coded instances side by side, from the app's subject picker." } ] }
],
worlds: [
  { name: "Versailles", note: "About 5.2M triangles built from a lathe and sweep architecture kit: palace, Latona fountain, broderie parterres, Grand Canal, the town and ~20k instanced countryside trees. Windows light up at night.",
    times: [ { f: "world_versailles_t7.jpg", label: "Sunrise 7:00" }, { f: "world_versailles_t12.jpg", label: "Noon" }, { f: "world_versailles_t18.3.jpg", label: "Golden hour" }, { f: "world_versailles_t22.5.jpg", label: "Night" } ],
    shots: [ { f: "old_v3_canal_sunset.jpg", t: "Sunset over the fountain", c: "Bloom, god rays and AgX tonemapping." }, { f: "old_v3_countryside_aerial.jpg", t: "Aerial: Grand Canal and countryside", c: "Instanced forest with LOD, crop fields, the town." } ] },
  { name: "Royal Garden: Loire Valley château", note: "After Villandry: Renaissance château, love-themed box parterres full of flowers, ornamental potager, rose arbors, water mirror, hornbeam maze, the Loire with a stone bridge, village, vineyards and hot-air balloons.",
    times: [ { f: "world_royal_garden_t7.jpg", label: "Sunrise 7:00" }, { f: "world_royal_garden_t12.jpg", label: "Noon" }, { f: "world_royal_garden_t18.3.jpg", label: "Golden hour" }, { f: "world_royal_garden_t22.5.jpg", label: "Night" } ],
    shots: [ { f: "old_v3_loire_potager.jpg", t: "Potager and flower parterres", c: "Procedural planting beds." }, { f: "old_v3_loire_night.jpg", t: "Château at night", c: "Glass lit from inside, moon and stars." } ] },
  { name: "Tropical beach", note: "Long coastline with Gerstner-wave water, screen-space reflections, refraction and caustics, layered rocks, realistic palms, resort hotels with pools, overwater villas and a caravel at anchor.",
    times: [ { f: "world_beach_t7.jpg", label: "Sunrise 7:00" }, { f: "world_beach_t12.jpg", label: "Noon" }, { f: "world_beach_t18.3.jpg", label: "Golden hour" }, { f: "world_beach_t22.5.jpg", label: "Night" } ],
    shots: [ { f: "old_v3_beach.jpg", t: "Pier and shallows", c: "Beer-Lambert absorption tints the water by depth." }, { f: "old_v3_beach_hotels.jpg", t: "Resort hotels", c: "Designed towers and lounger rows." } ] },
  { name: "Forest", note: "Recursively branched oak, beech, birch and spruce with three LODs, ferns and shrubs, a lake and cabin, snowy mountains, and a wandering castle on legs.",
    times: [ { f: "world_forest_t7.jpg", label: "Sunrise 7:00" }, { f: "world_forest_t12.jpg", label: "Noon" }, { f: "world_forest_t18.3.jpg", label: "Golden hour" }, { f: "world_forest_t22.5.jpg", label: "Night" } ],
    shots: [ { f: "old_v3_forest_castle.jpg", t: "The walking castle", c: "Easter egg striding through the valley." }, { f: "old_v3_forest_lake_shore.jpg", t: "Lake shore", c: "Smooth shoreline after the zigzag fix." } ] }
],
panels: [
  { f: "panel_0.jpg", t: "0. Immersive World", c: "World picker; time of day, latitude, day of year, compass, turbidity, cloud cover, fog and wind; photo placement and photo spots." },
  { f: "panel_1.0.jpg", t: "Graphics: pipeline and debug view", c: "Live FPS, GPU ms and triangle counts; walk and drone buttons; classic or modern pipeline; quality preset; render scale; G-buffer debug picker." },
  { f: "panel_1.1.jpg", t: "Graphics: sun and shadows", c: "Sun intensity, cascade count and resolution, shadow distance, split lambda, PCSS, contact, cloud and grass shadows, far-cascade throttling." },
  { f: "panel_1.2.jpg", t: "Graphics: ambient and GI", c: "Sky-probe image-based lighting and GTAO radius, slices and steps." },
  { f: "panel_1.3.jpg", t: "Graphics: atmosphere and volumetrics", c: "God rays on or off, fog density and height, Henyey-Greenstein anisotropy, scattering intensity, march steps and distance." },
  { f: "panel_1.4.jpg", t: "Graphics: surfaces and effects", c: "Water SSR, lantern lights, fountain particles, grass and tree LOD distance, photo roughness." },
  { f: "panel_1.5.jpg", t: "Graphics: camera and post", c: "TAA history, CAS sharpening, auto exposure, AgX / ACES / Neutral / Reinhard, bloom, grading, vignette, grain, chromatic aberration, depth of field." },
  { f: "panel_2.jpg", t: "1. Image", c: "Load a photo by path or drag and drop, auto depth estimation, photo height, demo scene, existing depth maps, Python model and device." },
  { f: "panel_3.jpg", t: "2. Reconstruction", c: "Mesh resolution, photo FOV, near and far, disparity mode, smoothing, discontinuity cutting, subject matte and picker, TripoSR, solidify, relight albedo, live mesh stats." },
  { f: "panel_4.jpg", t: "3. Camera", c: "Field of view, reset, and jump back to the photo's original viewpoint." },
  { f: "panel_5.jpg", t: "4. Lighting (classic pipeline)", c: "Ambient, sun azimuth, elevation and colour, four point lights, Phong or Blinn-Phong, shininess, shadow bias, PCF softness, shadow map size." },
  { f: "panel_6.jpg", t: "5. Environment and view", c: "Environment presets, ground and sky, lit / normals / depth view modes, wireframe, light gizmos." },
  { f: "panel_7.jpg", t: "6. Performance and experiments", c: "FPS, GPU time, depth and mesh build timings, VSync, screenshots, original-view export for PSNR/SSIM, CSV benchmark, shader hot reload." }
],
panelFull: { f: "uifull_3.jpg", t: "The panel in context", c: "Reconstruction open on the left, the input photo and its depth map in the Previews window on the right." },
subjects: [
  { f: "subject_wemby_versailles.jpg", t: "Versailles forecourt", c: "Full-3D subject with a sun shadow on the cobbles." },
  { f: "subject_wemby_yaw180.jpg", t: "Facing the palace", c: "Same scene, camera turned 180°." },
  { f: "subject_wemby_yaw35.jpg", t: "Garden alley", c: "Orbited 35°." },
  { f: "subject_wemby_yaw90.jpg", t: "Side view", c: "Orbited 90°; the AI-completed side holds up." },
  { f: "subject_goat_yaw40.jpg", t: "Hornbeam alley", c: "Second run of the pipeline, a different placement." },
  { f: "subject_wemby_night.jpg", t: "At night", c: "Lit only by the moon, sky and the palace windows." },
  { f: "subject_wemby_beach.jpg", t: "On the pier", c: "With the caravel at anchor behind." },
  { f: "subject_wemby_forest.jpg", t: "In the meadow", c: "Instanced grass with wind, birches behind." },
  { f: "subject_apple_yaw60.jpg", t: "Giant apple among the statues", c: "Royal Garden, orbited 60°." },
  { f: "subject_wemby_normals.jpg", t: "Normals buffer", c: "The subject's depth-derived normal map in the G-buffer." },
  { f: "subject_wemby_classic.jpg", t: "Same scene, classic pipeline", c: "Forward Blinn-Phong for comparison." },
  { f: "old_v3_photo_in_world.jpg", t: "Motorbike by the fountain", c: "2.5D solidified mesh from the depth map." }
],
debug: [
  { f: "debug_0_final.jpg", t: "Final image", c: "HDR, TAA, auto-exposure, bloom, AgX." },
  { f: "debug_1_albedo.jpg", t: "Albedo", c: "Procedural materials: ashlar stone, marble, gilded metal, gravel." },
  { f: "debug_2_normals.jpg", t: "Normals", c: "Octahedral-encoded, with derivative bump mapping." },
  { f: "debug_3_roughmetal.jpg", t: "Roughness / metallic", c: "Gilded fountain figures read as metal." },
  { f: "debug_4_ao.jpg", t: "Ambient occlusion", c: "Blurred GTAO with multi-bounce fit." },
  { f: "debug_10_gtao_raw.jpg", t: "GTAO raw", c: "Half resolution, before the bilateral blur." },
  { f: "debug_5_sunshadow.jpg", t: "Sun shadow", c: "PCSS soft shadows plus contact shadows." },
  { f: "debug_6_cascades.jpg", t: "Shadow cascades", c: "Four texel-snapped cascades, coloured by split." },
  { f: "debug_7_emissive.jpg", t: "Emissive (night)", c: "Windows and lanterns." },
  { f: "debug_9_bloom.jpg", t: "Bloom (night)", c: "Karis-averaged downsample, tent upsample." },
  { f: "forest_godrays.jpg", t: "Forest at golden hour", c: "Aerial perspective and ray-marched height fog soften the far hills." }
],
presets: [
  { f: "preset_crop_0.jpg", t: "Low", c: "Lower render scale and shadow resolution." },
  { f: "preset_crop_1.jpg", t: "Medium", c: "" },
  { f: "preset_crop_2.jpg", t: "High (default)", c: "About 10 ms GPU at 1080p on an M5 Pro." },
  { f: "preset_crop_3.jpg", t: "Ultra", c: "Sharper shadows, window mullions, pool reflections." }
],
modes: [
  { f: "drone_hud_versailles.jpg", t: "Drone HUD", c: "Hold still to stabilise and autofocus; thin-lens depth of field." },
  { f: "polaroid_dev_versailles.jpg", t: "Print developing", c: "Dye layers emerge blue, then green, then red." },
  { f: "polaroid_done_versailles.jpg", t: "Developed print", c: "Film look: S-curve, split toning, grain. Save or pin it." },
  { f: "drone_hud_beach.jpg", t: "Drone over the beach", c: "" },
  { f: "polaroid_dev_beach.jpg", t: "Beach print developing", c: "" },
  { f: "polaroid_done_beach.jpg", t: "Beach print", c: "" },
  { f: "old_polaroid_20261129_140012.jpg", t: "A saved polaroid", c: "Written to outputs/polaroids/." },
  { f: "old_v3_polaroid_review.jpg", t: "Review screen", c: "Caption, save, or pin to the gallery." },
  { f: "walk_versailles.jpg", t: "Walk mode: Versailles", c: "First person with collision and stairs." },
  { f: "walk_royal_garden.jpg", t: "Walk mode: Royal Garden", c: "Among the urns and topiary." },
  { f: "walk_beach.jpg", t: "Walk mode: beach", c: "On the pier." },
  { f: "walk_forest.jpg", t: "Walk mode: forest", c: "Toward the lake and the castle." }
],
details: [
  { f: "old_v3_facade_closeup.jpg", t: "Palace façade", c: "Rusticated stone, arched windows, balustrade with urns." },
  { f: "old_v3_night.jpg", t: "Versailles at night", c: "Instanced lantern lights in one draw call." },
  { f: "old_v3_bosquets_ground.jpg", t: "Bosquets at ground level", c: "Clipped trees, gravel and statues." },
  { f: "old_pools_fixed.jpg", t: "Palace pools", c: "Reflecting pools after the water fix." },
  { f: "old_v3_loire_garden.jpg", t: "Loire château parterres", c: "Box hedges in heart patterns." },
  { f: "old_v3_forest.jpg", t: "Forest meadow", c: "Branching trees with leaf-card canopies." },
  { f: "old_v3_walk_versailles.jpg", t: "Walking to the palace", c: "" },
  { f: "old_v3_drone_hud.jpg", t: "Drone framing the palace", c: "" }
],
history: [
  { f: "old_v2_baseline.jpg", t: "v2 baseline", c: "Before the modern renderer: forward shading, gradient sky." },
  { f: "old_garden.jpg", t: "First garden world", c: "Early terrain and props." },
  { f: "old_beach.jpg", t: "First beach", c: "Before the new water shader and coastline." },
  { f: "old_world_smoke.jpg", t: "UI and smoke test", c: "The Dear ImGui control panel." },
  { f: "old_beach_smoke.jpg", t: "Beach smoke test", c: "Every setting exposed live." }
]
};
