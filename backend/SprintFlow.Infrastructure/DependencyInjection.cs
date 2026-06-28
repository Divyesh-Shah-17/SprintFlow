using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using SprintFlow.Application.Common.Interfaces;

namespace SprintFlow.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructureServices(this IServiceCollection services, IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("DefaultConnection") ?? "Data Source=sprintflow.db";
        services.AddDbContext<SprintFlowDbContext>(options =>
            options.UseSqlite(connectionString));
        services.AddScoped<ISprintFlowDbContext>(provider => provider.GetRequiredService<SprintFlowDbContext>());
        return services;
    }
}
