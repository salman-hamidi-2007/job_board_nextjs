let tempToken: string | null = null;

export const temp2faTokenStore = {
  get(): string | null {
    return tempToken;
  },
  set(token: string | null): void {
    tempToken = token;
  },
  clear(): void {
    tempToken = null;
  },
};
