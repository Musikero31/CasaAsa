import { Routes } from "@angular/router";
import { ChangePassword } from "./change-password/change-password";
import { Confirmation } from "./confirmation/confirmation";
import { Login } from "./login/login";
import { Register } from "./register/register";
import { ForgotPassword } from "./forgot-password/forgot-password";

export const authRoutes: Routes = [
    {
        path: '',
        component: Login,
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login,
        pathMatch: 'full'
    },
    {
        path: 'register',
        component: Register,
        pathMatch: 'full'
    },
    {
        path: "confirm",
        component: Confirmation,
        pathMatch: 'full'
    },
    {
        path: "change-password",
        component: ChangePassword,
        pathMatch: 'full'
    },
    {
        path: 'forgot-password',
        component: ForgotPassword,
        pathMatch: 'full'
    },
]