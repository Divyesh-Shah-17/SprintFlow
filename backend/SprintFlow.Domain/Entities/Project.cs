using System.Collections.Generic;

namespace SprintFlow.Domain.Entities;

public class Project
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int WorkspaceId { get; set; }
    public Workspace Workspace { get; set; } = null!;
    public ICollection<Sprint> Sprints { get; set; } = new List<Sprint>();
    public ICollection<Issue> Issues { get; set; } = new List<Issue>();
}
