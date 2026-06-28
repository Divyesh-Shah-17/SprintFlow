using System;
using System.Collections.Generic;

namespace SprintFlow.Domain.Entities;

public class Sprint
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int ProjectId { get; set; }
    public Project Project { get; set; } = null!;
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public bool IsActive { get; set; }
    public bool IsCompleted { get; set; }
    public ICollection<Issue> Issues { get; set; } = new List<Issue>();
}
