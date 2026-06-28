using Xunit;
using SprintFlow.Domain.Enums;
using SprintFlow.Domain.Validation;

namespace SprintFlow.Domain.Tests;

public class IssueTransitionValidatorTests
{
    [Theory]
    [InlineData(IssueStatus.ToDo, IssueStatus.InProgress, true, true)]
    [InlineData(IssueStatus.ToDo, IssueStatus.InProgress, false, false)]
    [InlineData(IssueStatus.InProgress, IssueStatus.Review, true, true)]
    [InlineData(IssueStatus.InProgress, IssueStatus.Review, false, true)]
    [InlineData(IssueStatus.Review, IssueStatus.Done, true, true)]
    [InlineData(IssueStatus.ToDo, IssueStatus.Review, true, false)]
    [InlineData(IssueStatus.Review, IssueStatus.InProgress, true, false)]
    public void TestTransitions(IssueStatus current, IssueStatus next, bool isActiveSprint, bool expectedResult)
    {
        bool result = IssueTransitionValidator.ValidateTransition(current, next, isActiveSprint, out _);
        Assert.Equal(expectedResult, result);
    }
}
