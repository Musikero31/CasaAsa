using AutoMapper;
using CasaAsa.API.Areas.MealPlan.Data;
using CasaAsa.API.Areas.Menu.Data;
using CasaAsa.API.Areas.Menu.Models;
using CasaAsa.Core.BusinessModels;
using CasaAsa.Data.Entities;

namespace CasaAsa.API.Configuration.Profiles
{
    public class MenuCategoryViewModelProfiles : Profile
    {
        public MenuCategoryViewModelProfiles()
        {
            CreateMap<MenuCategoryRequest, MenuCategory>().ReverseMap();
            CreateMap<MenuCategoryViewModel, MenuCategories>()
                .ReverseMap();
            CreateMap<MenuViewModel, Menu>()
                .ForMember(dest => dest.MenuCategoryId, source => source.MapFrom(src => src.CategoryId))
                .ReverseMap();
            CreateMap<MealPlanDetail, MealPlanDetailViewModel>().ReverseMap();
        }
    }
}
