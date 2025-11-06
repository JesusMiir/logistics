export class InMemoryRepository {
  constructor() {
    this.store = new Map();
  }
  async findAll() {
    return Array.from(this.store.values());
  }
  async findById(id) {
    return this.store.get(id);
  }
  async create(entity) {
    this.store.set(entity.id, entity);
    return entity;
  }
  async update(id, partial) {
    const current = this.store.get(id);
    if (!current) return undefined;
    const updated = { ...current, ...partial };
    this.store.set(id, updated);
    return updated;
  }
  async delete(id) {
    return this.store.delete(id);
  }
}

