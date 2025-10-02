<template>
  <el-card class="account-card">
    <el-form :model="localAccount" :rules="rules" ref="formRef" label-width="90px" @submit.prevent class="account-form-row">
      <el-form-item label="Метки" prop="labels" class="form-labels">
        <el-input
          v-model="labelInput"
          :maxlength="50"
          @blur="onLabelBlur"
          placeholder="Значение"
          :class="{ error: errors.labels }"
        />
      </el-form-item>
      <el-form-item label="Тип записи" prop="type" class="form-type">
        <el-select v-model="localAccount.type" @change="onTypeChange" placeholder="Тип">
          <el-option label="LDAP" value="LDAP" />
          <el-option label="Локальная" value="Локальная" />
        </el-select>
      </el-form-item>
      <el-form-item label="Логин" prop="login" class="form-login">
        <el-input
          v-model="localAccount.login"
          :maxlength="100"
          @blur="onLoginBlur"
          placeholder="Значение"
          :class="{ error: errors.login }"
        />
      </el-form-item>
      <el-form-item v-if="localAccount.type === 'Локальная'" label="Пароль" prop="password" class="form-password">
        <el-input
          v-model="localAccount.password"
          :maxlength="100"
          show-password
          @blur="onPasswordBlur"
          placeholder="Значение"
          :class="{ error: errors.password }"
        />
      </el-form-item>
      <div class="form-actions">
        <el-button type="danger" circle @click="$emit('remove', localAccount.id)" :icon="Delete" />
      </div>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { Account } from '../types/account';
import { Delete } from '@element-plus/icons-vue';

const props = defineProps<{ account: Account; index: number }>();
const emit = defineEmits(['remove', 'update']);

const localAccount = ref<Account>({ ...props.account });
const labelInput = ref(props.account.labels.map(l => l.text).join(';'));
const errors = ref<{ labels?: boolean; login?: boolean; password?: boolean }>({});

const rules = {
  labels: [
    { max: 50, message: 'Максимум 50 символов', trigger: 'blur' }
  ],
  login: [
    { required: true, message: 'Обязательное поле', trigger: 'blur' },
    { max: 100, message: 'Максимум 100 символов', trigger: 'blur' }
  ],
  password: [
    { required: true, message: 'Обязательное поле', trigger: 'blur' },
    { max: 100, message: 'Максимум 100 символов', trigger: 'blur' }
  ]
};

function onLabelBlur() {
  const arr = labelInput.value
    .split(';')
    .map(t => t.trim())
    .filter(Boolean)
    .map(text => ({ text }));
  localAccount.value.labels = arr;
  validateAndEmit();
}

function onTypeChange() {
  if (localAccount.value.type === 'LDAP') {
    localAccount.value.password = null;
  }
  validateAndEmit();
}

function onLoginBlur() {
  validateAndEmit();
}

function onPasswordBlur() {
  validateAndEmit();
}

function validateAndEmit() {
  errors.value = {};
  // labels
  if (labelInput.value.length > 50) errors.value.labels = true;
  // login
  if (!localAccount.value.login || localAccount.value.login.length > 100) errors.value.login = true;
  // password
  if (localAccount.value.type === 'Локальная') {
    if (!localAccount.value.password || localAccount.value.password.length > 100) errors.value.password = true;
  }
  emit('update', { ...localAccount.value, labels: [...localAccount.value.labels] }, errors.value);
}

watch(() => props.account, (newVal) => {
  localAccount.value = { ...newVal };
  labelInput.value = newVal.labels.map(l => l.text).join(';');
});
</script>

<style scoped>
/* Макетные стили */
.account-card {
  padding: 0 0 0 0;
  border: none;
  box-shadow: none;
  background: transparent;
}
.account-form-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 0;
}
.form-labels,
.form-type,
.form-login,
.form-password {
  margin-bottom: 0 !important;
}
.form-labels {
  flex: 1.5;
}
.form-type {
  flex: 1.1;
}
.form-login {
  flex: 1.2;
}
.form-password {
  flex: 1.2;
}
.form-actions {
  display: flex;
  align-items: center;
  margin-left: 8px;
}
.error .el-input__wrapper {
  box-shadow: 0 0 0 1.5px #f56c6c inset !important;
}
</style>
