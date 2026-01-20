// lineart.frag.glsl
varying vec3 vNormal;

// A simple noise function to create a 'wobbly' line effect
float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

void main() {
  float intensity = dot(vNormal, vec3(0.0, 0.0, 1.0));
  float edgeThreshold = 0.4;
  
  // Add noise to the threshold to make the line look hand-drawn
  float noisyThreshold = edgeThreshold + (random(gl_FragCoord.xy / 100.0) - 0.5) * 0.1;

  if (intensity < noisyThreshold) {
    gl_FragColor = vec4(0.9, 0.9, 0.95, 1.0); // Line color
  } else {
    discard; // Make non-line parts transparent
  }
}
