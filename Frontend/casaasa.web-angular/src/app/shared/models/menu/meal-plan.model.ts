import { MealPlanDetailModel } from "./meal-plan-detail.model";

export interface MealPlanModel {
    mealPlanId: number;
    menuDate: Date;
    lockDate: Date;
    isActivated: boolean;
    menuOfTheDayDetails: MealPlanDetailModel[];
}