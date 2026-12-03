namespace CasaAsa.API.Areas.MealPlan.Data
{
    public class MealPlanDetailViewModel
    {
        public int Id { get; set; }
        public int MenuOfTheDayId { get; set; }
        public int MenuDetailId { get; set; }
        public bool IsAvailable { get; set; }
        public int AvailableServings { get; set; }
    }
}
