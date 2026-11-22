import { Routes } from '@angular/router';
import { AppAdmin } from './features/admin/app-admin';
import { AppCustomer } from './features/customer/app-customer';
import { DashboardAdmin } from './features/admin/dashboard.admin/dashboard.admin';
import { DashboardCustomer } from './features/customer/dashboard.customer/dashboard.customer';
import { roleGuard } from './core/guards/role.guard';

import { menuRoutes } from './features/menu/menu.routes';
import { authRoutes } from './features/auth/auth.routes';

export const routes: Routes = [    
    {
        path: "admin",
        component: AppAdmin,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] },
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: DashboardAdmin }
        ]
    },
    {
        path: 'customer',
        component: AppCustomer,
        canActivate: [roleGuard],
        data: { roles: ['Customer'] },
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: DashboardCustomer }
        ]
    },    
    // Other custom routes    
    ...authRoutes,
    ...menuRoutes,
];
