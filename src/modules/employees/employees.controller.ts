import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { EmployeesService } from './employees.service';

@Controller('/employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}
  @Get('/')
  getAllEmployees() {
    return this.employeesService.getAllEmployees();
  }
  @Get('/highest-salary')
  getHighestSalary() {
    return this.employeesService.getHighestSalary();
  }
  @Get('/:id')
  getEmployeeById(@Param('id', ParseIntPipe) id: number) {
    return this.employeesService.getEmployeeById(id);
  }
  @Post('/')
  addEmployee(@Body() dto: any) {
    return this.employeesService.addEmployee(dto);
  }
  @Patch('/:id')
  updateEmployee(@Param('id', ParseIntPipe) id: number, @Body() dto: any) {
    return this.employeesService.updateEmployee(id, dto);
  }
  @Delete('/:id')
  deleteEmployee(@Param('id', ParseIntPipe) id: number) {
    return this.employeesService.deleteEmployee(id);
  }
}
