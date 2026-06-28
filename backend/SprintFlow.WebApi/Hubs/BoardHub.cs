using System.Threading.Tasks;
using Microsoft.AspNetCore.SignalR;

namespace SprintFlow.WebApi.Hubs;

public class BoardHub : Hub
{
    public async Task JoinProjectGroup(int projectId)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, $"project-{projectId}");
    }

    public async Task LeaveProjectGroup(int projectId)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"project-{projectId}");
    }
}
