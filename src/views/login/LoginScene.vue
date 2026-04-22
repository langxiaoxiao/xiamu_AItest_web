<script setup>
import { computed, onMounted, onUnmounted, reactive, ref, watch } from "vue";


const props = defineProps({
  isEmailActive: {
    type: Boolean,
    default: false,
  },
  isPasswordActive: {
    type: Boolean,
    default: false,
  },
  passwordLength: {
    type: Number,
    default: 0,
  },
  revealPassword: {
    type: Boolean,
    default: false,
  },
});

const stageRef = ref(null);
const pointer = reactive({ x: 0, y: 0 });

const characterConfigs = [
  {
    id: "violet",
    className: "character character-violet",
    anchor: [0.28, 0.42],
    intensity: 1,
    faceScaleX: 1,
    faceScaleY: 1,
    skewScale: 1,
    largeEyes: true,
    mouth: false,
    engagedPose: { faceX: 10, faceY: 10, skew: -14, shiftX: 0, rise: 0 },
    coverPose: { faceX: 10, faceY: 14, skew: -13, shiftX: 42, rise: 38 },
    revealPose: { faceX: -6, faceY: -4, skew: 0, shiftX: 0, rise: 10 },
  },
  {
    id: "charcoal",
    className: "character character-charcoal",
    anchor: [0.49, 0.38],
    intensity: 0.85,
    faceScaleX: 0.85,
    faceScaleY: 0.85,
    skewScale: 0.7,
    largeEyes: true,
    mouth: false,
    engagedPose: { faceX: 6, faceY: 4, skew: 0, shiftX: 0, rise: 0 },
    coverPose: { faceX: 2, faceY: -10, skew: 9, shiftX: 18, rise: 0 },
    revealPose: { faceX: -4, faceY: -4, skew: 0, shiftX: 0, rise: 0 },
  },
  {
    id: "peach",
    className: "character character-peach",
    anchor: [0.18, 0.58],
    intensity: 0.6,
    faceScaleX: 0.8,
    faceScaleY: 0.7,
    skewScale: 0.55,
    largeEyes: false,
    mouth: false,
    compactFace: true,
    coverPose: { faceX: -5, faceY: -4, skew: 0, shiftX: 0, rise: 0 },
    revealPose: { faceX: -5, faceY: -4, skew: 0, shiftX: 0, rise: 0 },
  },
  {
    id: "yellow",
    className: "character character-yellow",
    anchor: [0.68, 0.5],
    intensity: 0.68,
    faceScaleX: 0.8,
    faceScaleY: 0.8,
    skewScale: 0.55,
    largeEyes: false,
    mouth: true,
    compactFace: true,
    coverPose: { faceX: -5, faceY: -4, skew: 0, shiftX: 0, rise: 0 },
    revealPose: { faceX: -5, faceY: -4, skew: 0, shiftX: 0, rise: 0 },
  },
];

const mood = computed(() =>
    computeSceneMood({
      isEmailActive: props.isEmailActive,
      isPasswordActive: props.isPasswordActive,
      passwordLength: props.passwordLength,
      revealPassword: props.revealPassword,
    })
);

const posedCharacters = computed(() => {
  if (!stageRef.value) {
    return characterConfigs.map((config) => ({
      ...config,
      shellStyle: {},
      faceStyle: {},
      mouthStyle: {},
    }));
  }

  const bounds = stageRef.value.getBoundingClientRect();

  return characterConfigs.map((config) => {
    const base = computeCharacterState({
      pointerX: pointer.x,
      pointerY: pointer.y,
      anchorX: bounds.left + bounds.width * config.anchor[0],
      anchorY: bounds.top + bounds.height * config.anchor[1],
      intensity: config.intensity,
      isTyping: props.isEmailActive,
      mood: mood.value,
    });

    let pose = {
      faceX: Math.round(base.faceX * config.faceScaleX),
      faceY: Math.round(base.faceY * config.faceScaleY),
      skew: Math.round(base.skew * config.skewScale),
      shiftX: base.shiftX,
      rise: base.rise,
    };

    if (mood.value === "engaged" && props.isEmailActive && config.engagedPose) {
      pose = { ...pose, ...config.engagedPose };
    }

    if (mood.value === "covered") {
      pose = { ...pose, ...config.coverPose };
    }

    if (mood.value === "reveal") {
      pose = { ...pose, ...config.revealPose };
    }

    return {
      ...config,
      shellStyle: {
        "--skew": `${pose.skew}deg`,
        "--shift-x": `${pose.shiftX}px`,
        "--rise": `${pose.rise}px`,
      },
      faceStyle: {
        "--face-x": `${pose.faceX}px`,
        "--face-y": `${pose.faceY}px`,
        "--pupil-x": `${Math.round(pose.faceX * 0.35)}px`,
        "--pupil-y": `${Math.round(pose.faceY * 0.35)}px`,
      },
      mouthStyle: {
        "--face-x": `${pose.faceX}px`,
        "--face-y": `${pose.faceY}px`,
      },
    };
  });
});

function setPointerToCenter() {
  if (!stageRef.value) {
    return;
  }

  const bounds = stageRef.value.getBoundingClientRect();
  pointer.x = bounds.left + bounds.width / 2;
  pointer.y = bounds.top + bounds.height / 2;
}

function handlePointerMove(event) {
  pointer.x = event.clientX;
  pointer.y = event.clientY;
}

function handleResize() {
  setPointerToCenter();
}

watch(mood, (value) => {
  document.body.dataset.sceneMood = value;
}, { immediate: true });

onMounted(() => {
  setPointerToCenter();
  window.addEventListener("pointermove", handlePointerMove);
  window.addEventListener("resize", handleResize);
});

onUnmounted(() => {
  window.removeEventListener("pointermove", handlePointerMove);
  window.removeEventListener("resize", handleResize);
});
</script>

<template>
  <section class="scene-panel">
    <div class="scene-backdrop"></div>
    <div class="noise-layer"></div>

    <header class="brand-row motion-up motion-delay-1">
      <a href="#" class="brand-lockup" aria-label="CareerCompass">
        <span class="brand-mark" aria-hidden="true">
          <span></span>
        </span>
        <span class="brand-copy">
          <strong>CareerCompass</strong>
          <small>Vue Motion Login</small>
        </span>
      </a>
    </header>

    <div ref="stageRef" class="scene-stage motion-up motion-delay-3" data-scene>
      <div class="orb orb-a"></div>
      <div class="orb orb-b"></div>
      <div class="orb orb-c"></div>

      <div
          v-for="character in posedCharacters"
          :key="character.id"
          :class="character.className"
      >
        <div class="character-shell" :style="character.shellStyle">
          <div
              :class="['face-cluster', character.compactFace ? 'compact-face' : '']"
              :style="character.faceStyle"
          >
            <template v-if="character.largeEyes">
              <span
                  :class="[
                  'eye',
                  'eye-blink',
                  character.id === 'violet' ? 'eye-delay-1' : 'eye-delay-2',
                ]"
              >
                <span class="pupil"></span>
              </span>
              <span
                  :class="[
                  'eye',
                  'eye-blink',
                  character.id === 'violet' ? 'eye-delay-1' : 'eye-delay-2',
                ]"
              >
                <span class="pupil"></span>
              </span>
            </template>

            <template v-else>
              <span class="dot-eye">
                <span class="dot-pupil"></span>
              </span>
              <span class="dot-eye">
                <span class="dot-pupil"></span>
              </span>
            </template>
          </div>

          <span
              v-if="character.mouth"
              class="mouth"
              :style="character.mouthStyle"
          ></span>
        </div>
      </div>
    </div>

    <footer class="scene-footer motion-up motion-delay-4">
      <a href="#">Privacy</a>
      <a href="#">Terms</a>
      <a href="#">Status</a>
    </footer>
  </section>
</template>
