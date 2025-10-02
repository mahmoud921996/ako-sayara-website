<template>
  <v-dialog v-model="model" :persistent="persistent" :max-width="maxWidth">
    <v-card class="pa-2 py-4" rounded="xl">
      <v-card-title class="text-h6">
        {{ title }}
      </v-card-title>

      <v-card-text>
        <slot />
      </v-card-text>

      <v-card-actions class="justify-start" v-if="showActions">
        <slot name="actions">
          <v-spacer />
          <v-btn @click="closeDialog" color="secondary">Cancel</v-btn>
          <v-btn @click="confirmDialog" color="primary">Confirm</v-btn>
        </slot>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  modelValue: Boolean,
  title: {
    type: String,
    default: "",
  },
  persistent: {
    type: Boolean,
    default: false,
  },
  maxWidth: {
    type: [Number, String],
    default: 500,
  },
  showActions: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(["update:modelValue", "confirm", "cancel"]);

const model = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

const closeDialog = () => {
  emit("cancel");
  model.value = false;
};

const confirmDialog = () => {
  emit("confirm");
  model.value = false;
};
</script>
