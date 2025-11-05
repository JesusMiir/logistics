// Placeholder ORM wrapper to allow swapping implementations (TypeORM/Drizzle)
export interface Repository<T extends { id: string }> {
  findAll(): Promise<T[]>;
  findById(id: string): Promise<T | undefined>;
  create(entity: T): Promise<T>;
  update(id: string, partial: Partial<T>): Promise<T | undefined>;
  delete(id: string): Promise<boolean>;
}

export class InMemoryRepository<T extends { id: string }> implements Repository<T> {
  private store = new Map<string, T>();

  async findAll(): Promise<T[]> {
    return Array.from(this.store.values());
  }

  async findById(id: string): Promise<T | undefined> {
    return this.store.get(id);
  }

  async create(entity: T): Promise<T> {
    this.store.set(entity.id, entity);
    return entity;
  }

  async update(id: string, partial: Partial<T>): Promise<T | undefined> {
    const current = this.store.get(id);
    if (!current) return undefined;
    const updated = { ...current, ...partial } as T;
    this.store.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.store.delete(id);
  }
}

