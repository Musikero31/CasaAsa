namespace CasaAsa.API.Models
{
    /// <summary>
    /// This is for the general application response to be sent back to the client.
    /// </summary>
    public class CasaResponse
    {
        public bool Success { get; set; }
        public string? ErrorCode { get; set; }
        public List<string>? Errors { get; set; }
        public string? Message { get; set; }
    }
}
