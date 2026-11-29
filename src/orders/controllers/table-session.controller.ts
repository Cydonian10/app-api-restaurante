import { Authenticate } from '@nestjs/authentication';
import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { JwtAuthProvider } from '../../auth/providers/jwt-auth.provider.js';
import { TableSessionDetailResponseDto } from '../dtos/order-swagger.dto.js';
import { OrdersReadGuard } from '../guards/orders-read.guard.js';
import { GetTableSessionQuery } from '../queries/get-table-session/get-table-session.query.js';

@ApiTags('Órdenes')
@ApiBearerAuth()
@Authenticate({ providers: [JwtAuthProvider] })
@UseGuards(OrdersReadGuard)
@ApiUnauthorizedResponse({ description: 'Token ausente o inválido.' })
@ApiForbiddenResponse({ description: 'Rol no autorizado.' })
@Controller('dining/tables')
export class TableSessionController {
  constructor(private readonly queries: QueryBus) {}

  @Get(':id/session')
  @ApiOperation({
    summary:
      'Consultar la atención abierta y los pedidos por cliente de una mesa',
  })
  @ApiOkResponse({
    type: TableSessionDetailResponseDto,
    description: 'La atención es null si la mesa está libre.',
  })
  @ApiBadRequestResponse({ description: 'Identificador inválido.' })
  @ApiNotFoundResponse({ description: 'Mesa inexistente o inactiva.' })
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.queries.execute(new GetTableSessionQuery(id));
  }
}
