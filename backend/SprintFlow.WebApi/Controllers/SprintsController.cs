using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SprintFlow.Application.Common.Interfaces;
using SprintFlow.Domain.Entities;
using SprintFlow.Domain.Enums;

namespace SprintFlow.WebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SprintsController : ControllerBase
{
    private readonly ISprintFlowDbContext _dbContext;

    public SprintsController(ISprintFlowDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateSprintRequest request)
    {
        var sprint = new Sprint
        {
            Name = request.Name,
            ProjectId = request.ProjectId,
            StartDate = request.StartDate,
            EndDate = request.EndDate,
            IsActive = false,
            IsCompleted = false
        };

        _dbContext.Sprints.Add(sprint);
        await _dbContext.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = sprint.Id }, sprint);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var sprint = await _dbContext.Sprints
            .Include(s => s.Issues)
            .FirstOrDefaultAsync(s => s.Id == id);

        if (sprint == null)
        {
            return NotFound();
        }

        return Ok(sprint);
    }

    [HttpPost("{id}/start")]
    public async Task<IActionResult> Start(int id)
    {
        var sprint = await _dbContext.Sprints.FindAsync(id);
        if (sprint == null)
        {
            return NotFound();
        }

        var activeSprints = await _dbContext.Sprints
            .Where(s => s.ProjectId == sprint.ProjectId && s.IsActive)
            .ToListAsync();

        foreach (var activeSprint in activeSprints)
        {
            activeSprint.IsActive = false;
        }

        sprint.IsActive = true;
        sprint.IsCompleted = false;

        await _dbContext.SaveChangesAsync();

        return Ok(sprint);
    }

    [HttpPost("{id}/complete")]
    public async Task<IActionResult> Complete(int id)
    {
        var sprint = await _dbContext.Sprints.FindAsync(id);
        if (sprint == null)
        {
            return NotFound();
        }

        sprint.IsActive = false;
        sprint.IsCompleted = true;

        await _dbContext.SaveChangesAsync();

        return Ok(sprint);
    }

    [HttpGet("{id}/burndown")]
    public async Task<IActionResult> GetBurndownData(int id)
    {
        var sprint = await _dbContext.Sprints
            .Include(s => s.Issues)
            .FirstOrDefaultAsync(s => s.Id == id);

        if (sprint == null)
        {
            return NotFound();
        }

        int totalStoryPoints = sprint.Issues.Sum(i => i.StoryPoints);
        int totalDays = (sprint.EndDate.Date - sprint.StartDate.Date).Days;
        if (totalDays <= 0)
        {
            totalDays = 14;
        }

        var burndownData = new List<BurndownDataPoint>();

        for (int d = 0; d <= totalDays; d++)
        {
            var date = sprint.StartDate.AddDays(d);
            int remainingStoryPoints = totalStoryPoints;

            int completedPoints = sprint.Issues
                .Where(i => i.Status == IssueStatus.Done && i.UpdatedAt.Date <= date.Date)
                .Sum(i => i.StoryPoints);

            remainingStoryPoints -= completedPoints;

            double fractionRemaining = (double)(totalDays - d) / totalDays;
            int idealRemaining = (int)Math.Round(totalStoryPoints * fractionRemaining);
            if (idealRemaining < 0)
            {
                idealRemaining = 0;
            }

            burndownData.Add(new BurndownDataPoint
            {
                Date = date,
                RemainingStoryPoints = remainingStoryPoints,
                IdealRemainingStoryPoints = idealRemaining
            });
        }

        return Ok(burndownData);
    }
}

public class CreateSprintRequest
{
    public string Name { get; set; } = string.Empty;
    public int ProjectId { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
}

public class BurndownDataPoint
{
    public DateTime Date { get; set; }
    public int RemainingStoryPoints { get; set; }
    public int IdealRemainingStoryPoints { get; set; }
}
