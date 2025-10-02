import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import type { Account, LabelObj } from '../types/account';

function getDefaultAccount(): Account {
  return {
    id: Date.now() + Math.random(),
    labels: [],
    type: 'LDAP',
    login: '',
    password: null,
  };
}

const STORAGE_KEY = 'accounts';

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([]);

  function load() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        accounts.value = JSON.parse(raw);
      } catch {
        accounts.value = [];
      }
    }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts.value));
  }

  function addAccount() {
    accounts.value.push(getDefaultAccount());
    save();
  }

  function removeAccount(id: number) {
    accounts.value = accounts.value.filter(acc => acc.id !== id);
    save();
  }

  function updateAccount(updated: Account, errors?: any) {
    if (errors && Object.values(errors).some(Boolean)) return;
    const idx = accounts.value.findIndex(acc => acc.id === updated.id);
    if (idx !== -1) {
      accounts.value[idx] = { ...updated };
      save();
    }
  }

  load();
  watch(accounts, save, { deep: true });

  return { accounts, addAccount, removeAccount, updateAccount };
});
