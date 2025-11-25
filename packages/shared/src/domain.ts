export type PlayerKind = "registered" | "guest";

export interface PlayerDTO {
  id: string;
  kind: PlayerKind;
  nickname: string;
  accountId?: string;
}
