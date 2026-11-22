import { Routes } from "@angular/router";
import { roleGuard } from "../../core/guards/role.guard";
import { MenuDetail } from "./menu-detail/menu-detail";
import { MealOfTheDayAdmin } from "./meal-of-the-day.admin/meal-of-the-day.admin";

export const menuRoutes : Routes = [
    {
        path: "admin/menu-detail/:id",
        component: MenuDetail,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] }
    },
    {
        path: "admin/menu-detail",
        component: MenuDetail,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] }
    },
    {
        path: "admin/menu-list",
        component: MenuDetail,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] }
    },
    {
        path: "admin/meal-of-the-day",
        component: MealOfTheDayAdmin,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] }
    },
];