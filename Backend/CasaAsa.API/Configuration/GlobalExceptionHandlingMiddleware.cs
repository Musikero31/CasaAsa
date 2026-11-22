using CasaAsa.API.Models;

namespace CasaAsa.API.Configuration
{
    public sealed class GlobalExceptionHandlingMiddleware
    {
        private readonly RequestDelegate _requestDelegate;
        private readonly ILogger<GlobalExceptionHandlingMiddleware> _logger;

        public GlobalExceptionHandlingMiddleware(RequestDelegate requestDelegate,
                                                 ILogger<GlobalExceptionHandlingMiddleware> logger)
        {
            _requestDelegate = requestDelegate;
            _logger = logger;
        }

        public async Task Invoke(HttpContext context)
        {
            try
            {
                _logger.LogInformation($"Running {context.Request.Method}...");

                await _requestDelegate(context);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, ex.Message);

                context.Response.StatusCode = StatusCodes.Status500InternalServerError;
                context.Response.ContentType = "application/json";

                await context.Response.WriteAsJsonAsync<CasaResponse>(new CasaResponse
                {
                    Success = false,
                    Errors = ["An unexpected error occurred while processing your request. Please try again later. If the problem persists, contact support and provide the trace ID."],
                    Message = $"Trace Id: {context.TraceIdentifier}"
                });
            }
        }

    }
}
