/** The steps every order moves through, in order. Mirrors the `order_status` type in the database. */
export const ORDER_STATUSES = ["placed", "preparing", "packed", "on_the_way", "delivered"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type OrderEvent = { status: OrderStatus; at: string };
export type TrackedOrder = { reference: string; status: OrderStatus; updatedAt: string; events: OrderEvent[] };

export function isOrderStatus(value: unknown): value is OrderStatus {
  return typeof value === "string" && (ORDER_STATUSES as readonly string[]).includes(value);
}

/** Position of a status in the journey, starting at 0. */
export function stageIndex(status: OrderStatus): number {
  return ORDER_STATUSES.indexOf(status);
}

/**
 * When the order reached each step, in journey order. A step the order has not reached yet
 * (or was moved back from) has no time; a step reached twice shows its latest time.
 */
export function stageTimes(order: TrackedOrder): (string | undefined)[] {
  const current = stageIndex(order.status);
  return ORDER_STATUSES.map((status, index) => {
    if (index > current) return undefined;
    return order.events.filter((event) => event.status === status).at(-1)?.at;
  });
}
