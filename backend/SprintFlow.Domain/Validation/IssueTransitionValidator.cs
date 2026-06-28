using SprintFlow.Domain.Enums;

namespace SprintFlow.Domain.Validation;

public static class IssueTransitionValidator
{
    public static bool ValidateTransition(IssueStatus currentStatus, IssueStatus newStatus, bool isAssignedToActiveSprint, out string errorMessage)
    {
        errorMessage = string.Empty;
        if (currentStatus == newStatus)
        {
            return true;
        }
        bool isValidSequence = (currentStatus == IssueStatus.ToDo && newStatus == IssueStatus.InProgress) ||
                               (currentStatus == IssueStatus.InProgress && newStatus == IssueStatus.Review) ||
                               (currentStatus == IssueStatus.Review && newStatus == IssueStatus.Done);
        if (!isValidSequence)
        {
            errorMessage = $"Invalid transition from {currentStatus} to {newStatus}. Transitions must follow: ToDo -> InProgress -> Review -> Done.";
            return false;
        }
        if (newStatus == IssueStatus.InProgress && !isAssignedToActiveSprint)
        {
            errorMessage = "Moving an issue to 'InProgress' requires it to be assigned to an active Sprint.";
            return false;
        }
        return true;
    }
}
