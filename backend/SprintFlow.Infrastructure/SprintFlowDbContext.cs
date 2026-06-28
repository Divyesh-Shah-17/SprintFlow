using System;
using Microsoft.EntityFrameworkCore;
using SprintFlow.Application.Common.Interfaces;
using SprintFlow.Domain.Entities;
using SprintFlow.Domain.Enums;

namespace SprintFlow.Infrastructure;

public class SprintFlowDbContext : DbContext, ISprintFlowDbContext
{
    public SprintFlowDbContext(DbContextOptions<SprintFlowDbContext> options) : base(options)
    {
    }

    public DbSet<Workspace> Workspaces => Set<Workspace>();
    public DbSet<Project> Projects => Set<Project>();
    public DbSet<Sprint> Sprints => Set<Sprint>();
    public DbSet<Issue> Issues => Set<Issue>();
    public DbSet<Comment> Comments => Set<Comment>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Project>()
            .HasOne(p => p.Workspace)
            .WithMany(w => w.Projects)
            .HasForeignKey(p => p.WorkspaceId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Sprint>()
            .HasOne(s => s.Project)
            .WithMany(p => p.Sprints)
            .HasForeignKey(s => s.ProjectId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Issue>()
            .HasOne(i => i.Project)
            .WithMany(p => p.Issues)
            .HasForeignKey(i => i.ProjectId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Issue>()
            .HasOne(i => i.Sprint)
            .WithMany(s => s.Issues)
            .HasForeignKey(i => i.SprintId)
            .OnDelete(DeleteBehavior.SetNull);

        modelBuilder.Entity<Issue>()
            .HasOne(i => i.ParentIssue)
            .WithMany(i => i.SubTasks)
            .HasForeignKey(i => i.ParentIssueId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Comment>()
            .HasOne(c => c.Issue)
            .WithMany(i => i.Comments)
            .HasForeignKey(c => c.IssueId)
            .OnDelete(DeleteBehavior.Cascade);

        var fixedDate = new DateTime(2026, 6, 27, 0, 0, 0, DateTimeKind.Utc);

        modelBuilder.Entity<Workspace>().HasData(
            new Workspace { Id = 1, Name = "SprintFlow Workspace", CreatedAt = fixedDate }
        );

        modelBuilder.Entity<Project>().HasData(
            new Project { Id = 1, Name = "SprintFlow Platform Project", WorkspaceId = 1 }
        );

        modelBuilder.Entity<Sprint>().HasData(
            new Sprint
            {
                Id = 1,
                Name = "Sprint 1",
                ProjectId = 1,
                StartDate = fixedDate,
                EndDate = fixedDate.AddDays(14),
                IsActive = true,
                IsCompleted = false
            }
        );

        modelBuilder.Entity<Issue>().HasData(
            new Issue
            {
                Id = 1,
                Title = "Set up Project Architecture",
                Description = "Configure Clean Architecture, EF Core, Hot Chocolate, and SignalR.",
                Type = IssueType.Story,
                Status = IssueStatus.InProgress,
                Priority = IssuePriority.High,
                StoryPoints = 8,
                AssigneeId = "user-1",
                CreatorId = "user-2",
                CreatedAt = fixedDate,
                UpdatedAt = fixedDate,
                ProjectId = 1,
                SprintId = 1,
                ParentIssueId = null
            },
            new Issue
            {
                Id = 2,
                Title = "Define Domain Entities",
                Description = "Implement Workspace, Project, Sprint, Issue, and Comment classes.",
                Type = IssueType.Task,
                Status = IssueStatus.Done,
                Priority = IssuePriority.Medium,
                StoryPoints = 3,
                AssigneeId = "user-1",
                CreatorId = "user-2",
                CreatedAt = fixedDate,
                UpdatedAt = fixedDate,
                ProjectId = 1,
                SprintId = 1,
                ParentIssueId = 1
            },
            new Issue
            {
                Id = 3,
                Title = "Configure SQLite Database",
                Description = "Write migrations and seeding logic for SQLite database.",
                Type = IssueType.Task,
                Status = IssueStatus.InProgress,
                Priority = IssuePriority.High,
                StoryPoints = 3,
                AssigneeId = "user-2",
                CreatorId = "user-2",
                CreatedAt = fixedDate,
                UpdatedAt = fixedDate,
                ProjectId = 1,
                SprintId = 1,
                ParentIssueId = 1
            },
            new Issue
            {
                Id = 4,
                Title = "Setup SignalR BoardHub",
                Description = "Add real-time board movement notifications via BoardHub.",
                Type = IssueType.Story,
                Status = IssueStatus.ToDo,
                Priority = IssuePriority.High,
                StoryPoints = 5,
                AssigneeId = "user-3",
                CreatorId = "user-1",
                CreatedAt = fixedDate,
                UpdatedAt = fixedDate,
                ProjectId = 1,
                SprintId = 1,
                ParentIssueId = null
            },
            new Issue
            {
                Id = 5,
                Title = "Fix SignalR connection issue",
                Description = "Resolve WebSocket connection drop during board updates.",
                Type = IssueType.Bug,
                Status = IssueStatus.ToDo,
                Priority = IssuePriority.High,
                StoryPoints = 2,
                AssigneeId = "user-3",
                CreatorId = "user-1",
                CreatedAt = fixedDate,
                UpdatedAt = fixedDate,
                ProjectId = 1,
                SprintId = 1,
                ParentIssueId = 4
            },
            new Issue
            {
                Id = 6,
                Title = "Create Burndown chart component",
                Description = "Design the front-end burndown visualizer in the backlog.",
                Type = IssueType.Story,
                Status = IssueStatus.ToDo,
                Priority = IssuePriority.Low,
                StoryPoints = 5,
                AssigneeId = null,
                CreatorId = "user-1",
                CreatedAt = fixedDate,
                UpdatedAt = fixedDate,
                ProjectId = 1,
                SprintId = null,
                ParentIssueId = null
            }
        );

        modelBuilder.Entity<Comment>().HasData(
            new Comment { Id = 1, IssueId = 1, UserId = "user-2", Content = "Great start, looking forward to the core architecture!", CreatedAt = fixedDate },
            new Comment { Id = 2, IssueId = 1, UserId = "user-1", Content = "Base projects created, setting up EF Core now.", CreatedAt = fixedDate.AddHours(2) },
            new Comment { Id = 3, IssueId = 4, UserId = "user-3", Content = "I will look into SignalR hub configuration.", CreatedAt = fixedDate }
        );
    }
}
