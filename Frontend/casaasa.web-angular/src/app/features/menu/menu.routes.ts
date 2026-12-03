import { Routes } from "@angular/router";
import { roleGuard } from "../../core/guards/role.guard";
import { MenuDetail } from "./menu-detail/menu-detail";
import { MenuOfTheDayAdmin } from "./menu-of-the-day.admin/menu-of-the-day.admin";
import { MenuOfTheDayDetail } from "./menu-of-the-day-detail/menu-of-the-day-detail";
//import { MealOfTheDayAdmin } from "./meal-of-the-day.admin/meal-of-the-day.admin";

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
        path: "admin/menu-of-the-day",
        component: MenuOfTheDayAdmin,
        title: "Menu of the Day",
        canActivate: [roleGuard],
        data: { roles: ['Admin'] }
    },
    {
        path: "admin/menu-of-the-day/:id",
        component: MenuOfTheDayAdmin,
        title: "Menu of the Day",
        canActivate: [roleGuard],
        data: { roles: ['Admin'] }
    },
    {
        path: "admin/menu-of-the-day/detail/",
        component: MenuOfTheDayDetail,
        title: "Menu of the Day Detail",
        canActivate: [roleGuard],
        data: { roles: ['Admin'] }
    },
    {
        path: "admin/menu-of-the-day/detail/:id",
        component: MenuOfTheDayDetail,
        title: "Menu of the Day Detail",
        canActivate: [roleGuard],
        data: { roles: ['Admin'] }
    },
];