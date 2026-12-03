using CasaAsa.Core.BusinessModels;

namespace CasaAsa.API.Areas.MealPlan.Data
{
    public class MealPlanViewModel
    {
        public int Id { get; set; }
        public DateTime MenuDate { get; set; }
        public DateTime LockDate { get; set; }
        public bool IsActivated { get; set; }
        public List<MealPlanDetail>? MenuOfTheDayDetails { get; set; }
    }
}
