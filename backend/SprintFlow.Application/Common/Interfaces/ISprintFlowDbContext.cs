using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using SprintFlow.Domain.Entities;

namespace SprintFlow.Application.Common.Interfaces;

public interface ISprintFlowDbContext
{
    DbSet<Workspace> Workspaces { get; }
    DbSet<Project> Projects { get; }
    DbSet<Sprint> Sprints { get; }
    DbSet<Issue> Issues { get; }
    DbSet<Comment> Comments { get; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
