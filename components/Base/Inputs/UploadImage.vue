<template>
  <div class="image-upload-preview">
    <div class="d-flex align-start gap-4 flex-wrap">
      <v-file-upload
        v-if="!imagePreviews.length || multiple"
        v-model="componentValue"
        :icon="icon"
        :multiple="multiple"
        :error="!!veeValidateErrorMessage"
        variant="outlined"
        clearable
        hide-details
        :width="uploadWidth"
        :height="uploadHeight"
        density="comfortable"
        :title="title"
        :disabled="disabled"
      >
        <template v-slot:item></template>
        <template #icon>
          <img
            src="@/assets/icons/our mission.svg"
            alt="upload"
            width="100%"
            height="100%"
          />
        </template>
      </v-file-upload>
      <div
        v-for="(preview, index) in imagePreviews"
        :key="index"
        class="image-preview-container position-relative"
        @mouseenter="showActions[index] = true"
        @mouseleave="showActions[index] = false"
      >
        <v-img
          :src="preview.url"
          :width="previewWidth"
          :height="previewHeight"
          class="rounded"
          contain
        ></v-img>

        <v-overlay
          v-if="!disabled"
          :model-value="showActions[index]"
          contained
          class="d-flex align-center justify-center"
          scrim="rgba(0,0,0,0.6)"
        >
          <div class="d-flex gap-2">
            <v-btn
              flat
              icon
              color="primary"
              size="large"
              @click="viewImage(index)"
              variant="elevated"
              :width="widthAction"
              :height="heightAction"
            >
              <v-icon size="20">mdi-eye</v-icon>
            </v-btn>
            <v-btn
              flat
              icon
              color="red"
              size="large"
              @click="deleteImage(index)"
              variant="elevated"
              :width="widthAction"
              :height="heightAction"
            >
              <v-icon size="20">mdi-delete</v-icon>
            </v-btn>
          </div>
        </v-overlay>
      </div>
    </div>

    <div v-if="veeValidateErrorMessage" class="v-input__details mt-1">
      <div class="v-messages__message text-error">
        {{ veeValidateErrorMessage }}
      </div>
    </div>

    <v-dialog v-model="viewDialog" max-width="800px">
      <v-card>
        <v-card-title class="d-flex justify-space-between align-center">
          <span>{{ dialogTitle }}</span>
          <div class="d-flex align-center gap-2">
            <div
              v-if="imagePreviews.length > 1"
              class="d-flex align-center gap-1"
            >
              <v-btn
                flat
                icon
                size="small"
                @click="nextImage"
                :disabled="currentImageIndex === imagePreviews.length - 1"
              >
                <v-icon>mdi-chevron-right</v-icon>
              </v-btn>
              <span class="text-caption"
                >{{ currentImageIndex + 1 }} / {{ imagePreviews.length }}</span
              >
              <v-btn
                flat
                icon
                size="small"
                @click="previousImage"
                :disabled="currentImageIndex === 0"
              >
                <v-icon>mdi-chevron-left</v-icon>
              </v-btn>
            </div>
            <v-btn flat icon @click="viewDialog = false">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </div>
        </v-card-title>
        <v-card-text class="pa-0">
          <v-img
            v-if="currentImageUrl"
            :src="currentImageUrl"
            max-height="600"
            contain
          ></v-img>
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn color="primary" @click="viewDialog = false"> Close </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from "vue";
import { useField } from "vee-validate";
import { useI18n } from "vue-i18n";

// --- Props ---
const props = defineProps({
  // For v-model support (optional)
  modelValue: {
    type: [Array, String], // Allow String type
    default: undefined,
  },
  // For VeeValidate support (required)
  name: {
    type: String,
    default: "",
  },
  rules: {
    type: [String, Object],
    default: "",
  },
  // Component-specific props
  multiple: {
    type: Boolean,
    default: false,
  },
  icon: {
    type: String,
    default: "mdi-tray-arrow-up",
  },
  uploadWidth: {
    type: String,
    default: "160px",
  },
  uploadHeight: {
    type: String,
    default: "160px",
  },
  previewWidth: {
    type: [String, Number],
    default: 160,
  },
  previewHeight: {
    type: [String, Number],
    default: 160,
  },
  title: {
    type: String,
    default: "",
  },
  dialogTitle: {
    type: String,
    default: "Image Preview",
  },
  widthAction: {
    type: String,
    default: "56px",
  },
  heightAction: {
    type: String,
    default: "56px",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});
const { t } = useI18n();

// --- Emits ---
const emit = defineEmits(["update:modelValue"]);

// --- VeeValidate Integration ---
const { value: veeValidateValue, errorMessage: veeValidateErrorMessage } =
  useField(props.name, props.rules, {
    initialValue: props.modelValue,
    validateOnMount: false,
    // label: t(props.label),
  });

// --- Central State Management ---
// This computed property intelligently syncs v-model and VeeValidate.
const componentValue = computed({
  get() {
    return props.modelValue !== undefined
      ? props.modelValue
      : veeValidateValue.value;
  },
  set(newValue) {
    let updatedValue = newValue;

    if (props.multiple) {
      const currentFiles = Array.isArray(componentValue.value)
        ? componentValue.value
        : [];
      const newFiles = Array.isArray(newValue)
        ? newValue
        : [newValue].filter(Boolean);
      updatedValue = [...currentFiles, ...newFiles];
    }

    emit("update:modelValue", updatedValue);
    veeValidateValue.value = updatedValue;
  },
});

// --- Component State ---
const showActions = ref({});
const viewDialog = ref(false);
const currentImageIndex = ref(0);

const imagePreviews = computed(() => {
  const value = componentValue.value;
  let filesToProcess = [];

  if (Array.isArray(value)) {
    filesToProcess = value;
  } else if (value) {
    filesToProcess = [value];
  } else {
    return [];
  }

  return filesToProcess
    .map((file, index) => {
      if (file instanceof File) {
        return { url: URL.createObjectURL(file), index };
      }
      if (typeof file === "object" && file && file.photoUrl) {
        return {
          url: import.meta.env.VITE_API_BASE_IMAGE + file.photoUrl,
          index,
        };
      }
      if (typeof file === "string" && file) {
        return {
          url: file.startsWith("http")
            ? file
            : import.meta.env.VITE_API_BASE_IMAGE + file,
          index,
        };
      }
      return null;
    })
    .filter(Boolean);
});

const currentImageUrl = computed(() => {
  if (
    imagePreviews.value.length > 0 &&
    currentImageIndex.value < imagePreviews.value.length
  ) {
    return imagePreviews.value[currentImageIndex.value].url;
  }
  return null;
});

const deleteImage = (index) => {
  const preview = imagePreviews.value[index];
  if (preview?.url && preview.url.startsWith("blob:")) {
    URL.revokeObjectURL(preview.url);
  }

  let updatedValue;

  if (props.multiple) {
    const updatedFiles = [...(componentValue.value || [])];
    updatedFiles.splice(index, 1);
    updatedValue = updatedFiles;
  } else {
    updatedValue = null;
  }

  emit("update:modelValue", updatedValue);
  veeValidateValue.value = updatedValue;

  delete showActions.value[index];
};

const viewImage = (index) => {
  currentImageIndex.value = index;
  viewDialog.value = true;
};

const nextImage = () => {
  if (currentImageIndex.value < imagePreviews.value.length - 1) {
    currentImageIndex.value++;
  }
};

const previousImage = () => {
  if (currentImageIndex.value > 0) {
    currentImageIndex.value--;
  }
};

// --- Lifecycle ---
onUnmounted(() => {
  imagePreviews.value.forEach((preview) => {
    if (preview.url && preview.url.startsWith("blob:")) {
      URL.revokeObjectURL(preview.url);
    }
  });
});
</script>

<style scoped>
/* Main container */
.image-upload-preview {
  width: 100%;
}

/* Image preview container styles */
.image-preview-container {
  position: relative;
  display: inline-block;
  cursor: pointer;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.image-preview-container:hover {
  border-color: #1976d2;
  box-shadow: 0 4px 12px rgba(25, 118, 210, 0.2);
}

/* Gap utility for flexbox */
.gap-4 {
  gap: 1rem;
}

.gap-2 {
  gap: 0.5rem;
}

.gap-1 {
  gap: 0.25rem;
}

/* Flex wrap layout for multiple images */
.flex-wrap {
  flex-wrap: wrap;
  max-width: 100%;
}

/* Dialog styles */
.v-dialog .v-card {
  border-radius: 12px;
}

.v-dialog .v-card-title {
  background-color: #f5f5f5;
  font-weight: 600;
  padding: 16px 24px;
}

/* Navigation controls in dialog */
.text-caption {
  font-size: 0.75rem;
  color: rgba(0, 0, 0, 0.6);
  min-width: 60px;
  text-align: center;
}

/* Responsive layout */
@media (max-width: 768px) {
  .gap-4 {
    gap: 0.5rem;
  }

  .image-preview-container {
    margin-bottom: 4px;
  }
}
</style>
