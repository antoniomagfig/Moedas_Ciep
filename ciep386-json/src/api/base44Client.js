const STORAGE_KEY = "ciep386_json_db_v1";
const CURRENT_USER_KEY = "ciep386_current_user_id";

function getDefaultDb() {
  return {
    users: [],
    coinTransactions: [],
    rewards: [
      {
        id: "r1",
        name: "Dia sem dever de casa",
        description: "Você pode ficar sem dever de casa por um dia.",
        cost: 50,
        category: "beneficios",
        available: true,
        stock: 10,
      },
      {
        id: "r2",
        name: "Fila do lanche",
        description: "Ir para o começo da fila do lanche uma vez.",
        cost: 30,
        category: "reconhecimento",
        available: true,
        stock: 20,
      },
      {
        id: "r3",
        name: "Estrela da turma",
        description: "Seu nome no mural da turma.",
        cost: 20,
        category: "reconhecimento",
        available: true,
      },
    ],
    purchases: [],
  };
}

function loadDb() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const db = getDefaultDb();
      saveDb(db);
      return db;
    }
    return JSON.parse(raw);
  } catch (e) {
    const db = getDefaultDb();
    saveDb(db);
    return db;
  }
}

function saveDb(db) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
}

function applyFilters(items, filters) {
  if (!filters) return items;
  return items.filter((item) =>
    Object.entries(filters).every(([key, value]) => item[key] === value)
  );
}

function applySort(items, sort) {
  if (!sort) return items;
  const desc = sort.startsWith("-");
  const field = desc ? sort.slice(1) : sort;

  return [...items].sort((a, b) => {
    const av = a[field];
    const bv = b[field];
    if (av == null && bv == null) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    if (av < bv) return desc ? 1 : -1;
    if (av > bv) return desc ? -1 : 1;
    return 0;
  });
}

function applyLimit(items, limit) {
  if (!limit) return items;
  return items.slice(0, limit);
}

async function authMe() {
  let db = loadDb();
  let currentId = window.localStorage.getItem(CURRENT_USER_KEY);

  if (currentId) {
    const user = db.users.find((u) => u.id === currentId);
    if (user) return user;
  }

  const newUser = {
    id: generateId("user"),
    full_name: "",
    email: `user_${Date.now()}@ciep386.local`,
    user_type: null,
    student_class: null,
    teaching_classes: [],
    coin_balance: 0,
    total_coins_earned: 0,
  };

  db.users.push(newUser);
  saveDb(db);
  window.localStorage.setItem(CURRENT_USER_KEY, newUser.id);
  return newUser;
}

async function authUpdateMe(updateData) {
  const db = loadDb();
  let currentUser = await authMe();
  const idx = db.users.findIndex((u) => u.id === currentUser.id);
  if (idx === -1) throw new Error("Usuário não encontrado");

  const updated = {
    ...db.users[idx],
    ...updateData,
  };

  db.users[idx] = updated;
  saveDb(db);
  return updated;
}

async function authLogout() {
  window.localStorage.removeItem(CURRENT_USER_KEY);
}

const UserEntity = {
  async list() {
    const db = loadDb();
    return db.users;
  },

  async filter(filters, sort, limit) {
    let items = loadDb().users;
    items = applyFilters(items, filters);
    items = applySort(items, sort);
    items = applyLimit(items, limit);
    return items;
  },

  async update(id, data) {
    const db = loadDb();
    const idx = db.users.findIndex((u) => u.id === id);
    if (idx === -1) throw new Error("User não encontrado");
    db.users[idx] = { ...db.users[idx], ...data };
    saveDb(db);
    return db.users[idx];
  },
};

const CoinTransactionEntity = {
  async create(data) {
    const db = loadDb();
    const newTx = {
      id: generateId("tx"),
      created_date: new Date().toISOString(),
      ...data,
    };
    db.coinTransactions.push(newTx);
    saveDb(db);
    return newTx;
  },

  async list(sort, limit) {
    let items = loadDb().coinTransactions;
    items = applySort(items, sort);
    items = applyLimit(items, limit);
    return items;
  },

  async filter(filters, sort, limit) {
    let items = loadDb().coinTransactions;
    items = applyFilters(items, filters);
    items = applySort(items, sort);
    items = applyLimit(items, limit);
    return items;
  },
};

const RewardEntity = {
  async filter(filters) {
    let items = loadDb().rewards;
    items = applyFilters(items, filters);
    return items;
  },

  async update(id, data) {
    const db = loadDb();
    const idx = db.rewards.findIndex((r) => r.id === id);
    if (idx === -1) throw new Error("Reward não encontrado");
    db.rewards[idx] = { ...db.rewards[idx], ...data };
    saveDb(db);
    return db.rewards[idx];
  },

  async create(data) {
    const db = loadDb();
    const reward = {
      id: generateId("reward"),
      available: true,
      ...data,
    };
    db.rewards.push(reward);
    saveDb(db);
    return reward;
  },
};

const PurchaseEntity = {
  async create(data) {
    const db = loadDb();
    const purchase = {
      id: generateId("purchase"),
      created_date: new Date().toISOString(),
      status: "pendente",
      ...data,
    };
    db.purchases.push(purchase);
    saveDb(db);
    return purchase;
  },

  async filter(filters, sort, limit) {
    let items = loadDb().purchases;
    items = applyFilters(items, filters);
    items = applySort(items, sort);
    items = applyLimit(items, limit);
    return items;
  },

  async update(id, data) {
    const db = loadDb();
    const idx = db.purchases.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error("Purchase não encontrado");
    db.purchases[idx] = { ...db.purchases[idx], ...data };
    saveDb(db);
    return db.purchases[idx];
  },
};

export const base44 = {
  auth: {
    me: authMe,
    updateMe: authUpdateMe,
    logout: authLogout,
  },
  entities: {
    User: UserEntity,
    CoinTransaction: CoinTransactionEntity,
    Reward: RewardEntity,
    Purchase: PurchaseEntity,
  },
};
