using System;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using SprintFlow.Application.Common.Interfaces;
using SprintFlow.Domain.Entities;
using SprintFlow.Domain.Enums;
using SprintFlow.Domain.Validation;
using SprintFlow.WebApi.Hubs;

namespace SprintFlow.WebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class IssuesController : ControllerBase
{
    private readonly ISprintFlowDbContext _dbContext;
    private readonly IHubContext<BoardHub> _hubContext;

    public IssuesController(ISprintFlowDbContext dbContext, IHubContext<BoardHub> hubContext)
    {
        _dbContext = dbContext;
        _hubContext = hubContext;
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateIssueRequest request)
    {
        var issue = new Issue
        {
            Title = request.Title,
            Description = request.Description,
            Type = request.Type,
            Priority = request.Priority,
            StoryPoints = request.StoryPoints,
            AssigneeId = request.AssigneeId,
            CreatorId = request.CreatorId,
            ProjectId = request.ProjectId,
            SprintId = request.SprintId,
            ParentIssueId = request.ParentIssueId,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _dbContext.Issues.Add(issue);
        await _dbContext.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = issue.Id }, issue);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var issue = await _dbContext.Issues
            .Include(i => i.Comments)
            .Include(i => i.SubTasks)
            .FirstOrDefaultAsync(i => i.Id == id);

        if (issue == null)
        {
            return NotFound();
        }

        return Ok(issue);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, UpdateIssueRequest request)
    {
        var issue = await _dbContext.Issues.FindAsync(id);
        if (issue == null)
        {
            return NotFound();
        }

        issue.Title = request.Title;
        issue.Description = request.Description;
        issue.Type = request.Type;
        issue.Priority = request.Priority;
        issue.StoryPoints = request.StoryPoints;
        issue.AssigneeId = request.AssigneeId;
        issue.CreatorId = request.CreatorId;
        issue.SprintId = request.SprintId;
        issue.ParentIssueId = request.ParentIssueId;
        issue.UpdatedAt = DateTime.UtcNow;

        await _dbContext.SaveChangesAsync();

        return Ok(issue);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var issue = await _dbContext.Issues.FindAsync(id);
        if (issue == null)
        {
            return NotFound();
        }

        _dbContext.Issues.Remove(issue);
        await _dbContext.SaveChangesAsync();

        return NoContent();
    }

    [HttpPost("{id}/move")]
    public async Task<IActionResult> Move(int id, MoveIssueRequest request)
    {
        var issue = await _dbContext.Issues
            .Include(i => i.Sprint)
            .FirstOrDefaultAsync(i => i.Id == id);

        if (issue == null)
        {
            return NotFound();
        }

        int? targetSprintId = request.SprintId ?? issue.SprintId;
        bool isActiveSprint = false;

        if (targetSprintId.HasValue)
        {
            var sprint = await _dbContext.Sprints.FindAsync(targetSprintId.Value);
            if (sprint != null && sprint.IsActive)
            {
                isActiveSprint = true;
            }
        }

        if (!IssueTransitionValidator.ValidateTransition(issue.Status, request.Status, isActiveSprint, out string errorMessage))
        {
            return BadRequest(new { message = errorMessage });
        }

        issue.Status = request.Status;
        if (request.SprintId.HasValue || request.ClearSprint)
        {
            issue.SprintId = request.ClearSprint ? null : request.SprintId;
        }
        issue.UpdatedAt = DateTime.UtcNow;

        await _dbContext.SaveChangesAsync();

        await _hubContext.Clients.Group($"project-{issue.ProjectId}")
            .SendAsync("IssueMoved", issue.Id, issue.Status, issue.SprintId);

        return Ok(issue);
    }
}

public class CreateIssueRequest
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public IssueType Type { get; set; }
    public IssuePriority Priority { get; set; }
    public int StoryPoints { get; set; }
    public string? AssigneeId { get; set; }
    public string CreatorId { get; set; } = string.Empty;
    public int ProjectId { get; set; }
    public int? SprintId { get; set; }
    public int? ParentIssueId { get; set; }
}

public class UpdateIssueRequest
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public IssueType Type { get; set; }
    public IssuePriority Priority { get; set; }
    public int StoryPoints { get; set; }
    public string? AssigneeId { get; set; }
    public string CreatorId { get; set; } = string.Empty;
    public int? SprintId { get; set; }
    public int? ParentIssueId { get; set; }
}

public class MoveIssueRequest
{
    public IssueStatus Status { get; set; }
    public int? SprintId { get; set; }
    public bool ClearSprint { get; set; }
}
