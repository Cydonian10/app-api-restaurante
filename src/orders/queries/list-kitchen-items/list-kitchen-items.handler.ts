import { QueryHandler, type IQueryHandler } from '@nestjs/cqrs';
import { DataSource } from 'typeorm';
import { OrderItem } from '../../entities/order-item.entity.js';
import { MenuSelection } from '../../entities/menu-selection.entity.js';
import { OrderItemStatus } from '../../enums/order-item-status.enum.js';
import { ListKitchenItemsQuery } from './list-kitchen-items.query.js';

@QueryHandler(ListKitchenItemsQuery)
export class ListKitchenItemsHandler implements IQueryHandler<ListKitchenItemsQuery> {
  constructor(private readonly db: DataSource) {}

  async execute() {
    const items = await this.db
      .getRepository(OrderItem)
      .createQueryBuilder('item')
      .innerJoinAndSelect('item.order', 'order')
      .innerJoinAndSelect('order.tableSession', 'session')
      .innerJoinAndSelect('session.table', 'table')
      .innerJoinAndSelect('table.zone', 'zone')
      .innerJoinAndSelect('order.customer', 'customer')
      .leftJoinAndMapOne(
        'item.menuSelection',
        MenuSelection,
        'selection',
        'selection.orderItemId = item.id',
      )
      .where('session.closedAt IS NULL')
      .andWhere('item.status != :cancelled', {
        cancelled: OrderItemStatus.CANCELLED,
      })
      .orderBy('item.createdAt', 'ASC')
      .addOrderBy('item.id', 'ASC')
      .getMany();

    return items.map((item) => {
      const { order, ...unit } = item;
      return {
        ...unit,
        tableNumber: order.tableSession.table.number,
        zoneName: order.tableSession.table.zone.name,
        customerDisplayName:
          order.customer.name || `Cliente ${order.customer.sequence}`,
      };
    });
  }
}
