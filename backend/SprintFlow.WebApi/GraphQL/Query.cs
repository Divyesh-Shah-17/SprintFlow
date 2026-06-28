using System.Linq;
using Microsoft.EntityFrameworkCore;
using SprintFlow.Application.Common.Interfaces;
using SprintFlow.Domain.Entities;
using HotChocolate.Data;

namespace SprintFlow.WebApi.GraphQL;

public class Query
{
    [UseFiltering]
    [UseSorting]
    public IQueryable<Issue> GetIssues(ISprintFlowDbContext dbContext)
    {
        return dbContext.Issues
            .Include(i => i.Sprint)
            .Include(i => i.ParentIssue)
            .Include(i => i.SubTasks)
            .Include(i => i.Comments)
            .Include(i => i.Project);
    }

    [UseFiltering]
    [UseSorting]
    public IQueryable<Sprint> GetSprints(ISprintFlowDbContext dbContext)
    {
        return dbContext.Sprints
            .Include(s => s.Issues)
            .Include(s => s.Project);
    }

    [UseFiltering]
    [UseSorting]
    public IQueryable<Project> GetProjects(ISprintFlowDbContext dbContext)
    {
        return dbContext.Projects
            .Include(p => p.Sprints)
            .Include(p => p.Issues)
            .Include(p => p.Workspace);
    }

    [UseFiltering]
    [UseSorting]
    public IQueryable<Workspace> GetWorkspaces(ISprintFlowDbContext dbContext)
    {
        return dbContext.Workspaces
            .Include(w => w.Projects);
    }
}
