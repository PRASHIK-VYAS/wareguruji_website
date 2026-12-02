import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

/** Defence-in-depth helper: controllers/services still filter by schoolId/districtId/companyId. */
@Injectable()
export class ScopeGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    req.scope = {
      schoolIds: (req.user?.roles || [])
        .map((r: any) => r.schoolId)
        .filter(Boolean),
      districtIds: (req.user?.roles || [])
        .map((r: any) => r.districtId)
        .filter(Boolean),
      companyIds: (req.user?.roles || [])
        .map((r: any) => r.companyId)
        .filter(Boolean),
      isSuperAdmin: (req.user?.roles || []).some((r: any) => r.role === 'SUPER_ADMIN'),
    };
    return true;
  }
}
