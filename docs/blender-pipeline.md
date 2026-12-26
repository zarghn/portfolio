# Blender → WebGL Pipeline

The protagonist rig (`public/models/zahra-head.glb`) is authored in Blender and exported as glTF 2.0 binary (`.glb`), then gzip-compressed for inline single-file preload inside the WebGL stage.

## Named Rig Parts
- `Head_Lid` — hinged crown controlled by scroll choreography and click-to-open interaction
- `Eye_L` / `Eye_R` — independent gaze tracking with clamped yaw/pitch limits
- `Content_Origin` — anchor inside the cranial cavity where the 4 world pieces emerge

## Performance Notes
- Anisotropy capped at `1` across diffuse/normal/roughness maps to avoid mobile texture stalls
- Shaders pre-compiled (`renderer.compile(scene, camera)`) and warmed up behind the intro curtain before the opacity dissolve begins
