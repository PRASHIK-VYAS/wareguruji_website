import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest();
  return req.user as {
    userId: string;
    mobile: string;
    roles: Array<{ role: string; schoolId?: string; districtId?: string; companyId?: string }>;
  };
});
