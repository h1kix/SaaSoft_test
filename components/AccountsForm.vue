<template>
  <el-card class="accounts-form">
    <div class="header">
      <span class="title">Учетные записи</span>
      <el-button type="primary" circle @click="addAccount" :icon="Plus" />
    </div>
    <el-alert
      class="accounts-hint"
      title="Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;"
      type="info"
      show-icon
      :closable="false"
    />
    <div v-if="accounts.length === 0" class="empty">Нет учетных записей</div>
    <div v-for="(account, idx) in accounts" :key="account.id" class="account-item">
      <AccountItem
        :account="account"
        :index="idx"
        @remove="removeAccount"
        @update="updateAccount"
      />
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { useAccountsStore } from '../stores/accounts';
import { storeToRefs } from 'pinia';
import AccountItem from './AccountItem.vue';
import { Plus } from '@element-plus/icons-vue';

const store = useAccountsStore();
const { accounts } = storeToRefs(store);
const { addAccount, removeAccount, updateAccount } = store;
</script>

<style scoped>
/* Макетные стили */
.accounts-form {
  max-width: 900px;
  margin: 32px auto;
  padding: 32px 32px 24px 32px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px #0001;
}
.header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.title {
  font-size: 1.35rem;
  font-weight: 600;
  flex: 1;
}
.accounts-hint {
  margin-bottom: 18px;
  font-size: 15px;
}
.account-item {
  margin-bottom: 16px;
}
.empty {
  color: #888;
  text-align: center;
  margin: 32px 0;
}
</style>
