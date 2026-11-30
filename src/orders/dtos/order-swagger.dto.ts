import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { OrderItemStatus } from '../enums/order-item-status.enum.js';

export class MenuSelectionInputDto {
  @ApiPropertyOptional({ format: 'uuid' }) extraProductId?: string;
  @ApiPropertyOptional({ format: 'uuid' }) drinkProductId?: string;
}
export class OrderLineInputDto {
  @ApiProperty({ format: 'uuid' }) productId: string;
  @ApiProperty({ minimum: 1, type: 'integer' }) quantity: number;
  @ApiPropertyOptional({
    type: [MenuSelectionInputDto],
    description: 'Selecciones por unidad de menú, en orden.',
  })
  selections?: MenuSelectionInputDto[];
}
export class OrderItemsInputDto {
  @ApiProperty({ type: [OrderLineInputDto], minItems: 1 })
  items: OrderLineInputDto[];
}
export class MenuSelectionResponseDto {
  @ApiProperty({ format: 'uuid' }) id: string;
  @ApiProperty({ format: 'uuid' }) orderItemId: string;
  @ApiProperty({ type: String, format: 'uuid', nullable: true })
  extraProductId: string | null;
  @ApiProperty({ type: String, format: 'uuid', nullable: true })
  drinkProductId: string | null;
}
export class OrderItemResponseDto {
  @ApiProperty({ format: 'uuid' }) id: string;
  @ApiProperty({ format: 'uuid' }) orderId: string;
  @ApiProperty({ format: 'uuid' }) productId: string;
  @ApiProperty() productName: string;
  @ApiProperty({ example: '12.50' }) unitPrice: string;
  @ApiProperty({ enum: OrderItemStatus }) status: OrderItemStatus;
  @ApiProperty({ type: String, format: 'date-time', nullable: true })
  deliveredAt: Date | null;
  @ApiProperty({ type: String, format: 'date-time' }) createdAt: Date;
  @ApiProperty({ type: String, format: 'date-time' }) updatedAt: Date;
  @ApiPropertyOptional({ type: MenuSelectionResponseDto, nullable: true })
  menuSelection?: MenuSelectionResponseDto | null;
}
export class KitchenItemResponseDto extends OrderItemResponseDto {
  @ApiProperty({ type: 'integer' }) tableNumber: number;
  @ApiProperty() zoneName: string;
  @ApiProperty() customerDisplayName: string;
}
export class AdvanceOrderItemInputDto {
  @ApiProperty({
    enum: [
      OrderItemStatus.IN_PREPARATION,
      OrderItemStatus.READY,
      OrderItemStatus.DELIVERED,
    ],
  })
  status: OrderItemStatus;
}
export class OrderResponseDto {
  @ApiProperty({ format: 'uuid' }) id: string;
  @ApiProperty({ format: 'uuid' }) tableSessionId: string;
  @ApiProperty({ format: 'uuid' }) customerId: string;
  @ApiProperty({ type: String, format: 'date-time' }) createdAt: Date;
  @ApiProperty({ type: [OrderItemResponseDto] }) items: OrderItemResponseDto[];
}

export class TableSessionCustomerResponseDto {
  @ApiProperty({ format: 'uuid' }) id: string;
  @ApiProperty({ type: 'integer', minimum: 1 }) sequence: number;
  @ApiProperty({ type: String, nullable: true }) name: string | null;
  @ApiProperty({ description: 'Nombre del cliente o etiqueta automática.' })
  displayName: string;
  @ApiProperty({
    example: '47.50',
    description: 'Total provisional de unidades no canceladas.',
  })
  total: string;
  @ApiProperty({ type: [OrderResponseDto] }) orders: OrderResponseDto[];
}
export class OpenTableSessionResponseDto {
  @ApiProperty({ format: 'uuid' }) id: string;
  @ApiProperty({ type: String, format: 'date-time' }) openedAt: Date;
  @ApiProperty({ type: [TableSessionCustomerResponseDto] })
  customers: TableSessionCustomerResponseDto[];
}
export class TableSessionDetailResponseDto {
  @ApiProperty({ format: 'uuid' }) tableId: string;
  @ApiProperty({ type: OpenTableSessionResponseDto, nullable: true })
  session: OpenTableSessionResponseDto | null;
}

export class CatalogSnapshotProductDto {
  @ApiProperty({ format: 'uuid' }) id: string;
  @ApiProperty() nombre: string;
  @ApiProperty({ example: '12.50' }) precio: string;
  @ApiProperty({
    enum: ['BEBIDA', 'EXTRA', 'PLATO_FONDO', 'POSTRE', 'MENU', 'BEBIDA_MENU'],
  })
  tipo: string;
  @ApiProperty({ type: String, nullable: true }) descripcion: string | null;
  @ApiProperty({ type: String, nullable: true }) imageUrl: string | null;
}
export class CatalogSnapshotResponseDto {
  @ApiProperty({ format: 'uuid' }) id: string;
  @ApiProperty({ type: [CatalogSnapshotProductDto] })
  products: CatalogSnapshotProductDto[];
  @ApiProperty({ type: String, format: 'date-time' }) createdAt: Date;
}
export class CreateTableOrderInputDto extends OrderItemsInputDto {
  @ApiProperty({ format: 'uuid' }) snapshotId: string;
  @ApiPropertyOptional({
    format: 'uuid',
    description: 'Cliente existente en la atención; excluye customerName.',
  })
  customerId?: string;
  @ApiPropertyOptional({
    description: 'Nombre opcional para un cliente nuevo; excluye customerId.',
  })
  customerName?: string;
}
export class CreatedCustomerDto {
  @ApiProperty({ format: 'uuid' }) id: string;
  @ApiProperty({ format: 'uuid' }) tableSessionId: string;
  @ApiProperty({ type: 'integer' }) sequence: number;
  @ApiProperty({ type: String, nullable: true }) name: string | null;
}
export class CreateTableOrderResponseDto {
  @ApiProperty({ format: 'uuid' }) sessionId: string;
  @ApiProperty({ type: CreatedCustomerDto }) customer: CreatedCustomerDto;
  @ApiProperty({ type: OrderResponseDto }) order: OrderResponseDto;
}
