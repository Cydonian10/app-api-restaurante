import { z } from 'zod';
import { OrderItemStatus } from '../enums/order-item-status.enum.js';

export const advanceOrderItemSchema = z
  .object({
    status: z.enum([
      OrderItemStatus.IN_PREPARATION,
      OrderItemStatus.READY,
      OrderItemStatus.DELIVERED,
    ]),
  })
  .strict();
export type AdvanceOrderItemDto = z.infer<typeof advanceOrderItemSchema>;

const selectionSchema = z
  .object({
    extraProductId: z.uuid().optional(),
    drinkProductId: z.uuid().optional(),
  })
  .strict();

export const lineSchema = z
  .object({
    productId: z.uuid(),
    quantity: z.number().int().positive().safe(),
    selections: z.array(selectionSchema).optional(),
  })
  .strict()
  .refine(
    (line) => !line.selections || line.selections.length <= line.quantity,
    {
      message: 'No puede haber más selecciones que unidades',
      path: ['selections'],
    },
  );

export const orderItemsSchema = z
  .object({ items: z.array(lineSchema).min(1) })
  .strict();
export type OrderItemsDto = z.infer<typeof orderItemsSchema>;

export const createTableOrderSchema = z
  .object({
    snapshotId: z.uuid(),
    customerId: z.uuid().optional(),
    customerName: z.string().trim().max(120).optional(),
    items: z.array(lineSchema).min(1),
  })
  .strict()
  .refine((value) => !(value.customerId && value.customerName !== undefined), {
    message: 'Indica un cliente existente o un nombre para uno nuevo, no ambos',
  });
export type CreateTableOrderDto = z.infer<typeof createTableOrderSchema>;
