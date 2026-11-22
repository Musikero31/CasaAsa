using CasaAsa.API.Models;

namespace CasaAsa.API.Areas.Administrator.Data
{
    public class AuthenticationResponse : CasaResponse
    {
        public Guid? UserId { get; set; }
        public string? Username { get; set; }
        public string? FullName { get; set; }
        public List<string>? Roles { get; set; }        
    }
}
