using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace SprintFlow.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Workspaces",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Workspaces", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Projects",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    WorkspaceId = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Projects", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Projects_Workspaces_WorkspaceId",
                        column: x => x.WorkspaceId,
                        principalTable: "Workspaces",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Sprints",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    ProjectId = table.Column<int>(type: "INTEGER", nullable: false),
                    StartDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                    EndDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                    IsActive = table.Column<bool>(type: "INTEGER", nullable: false),
                    IsCompleted = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Sprints", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Sprints_Projects_ProjectId",
                        column: x => x.ProjectId,
                        principalTable: "Projects",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Issues",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Title = table.Column<string>(type: "TEXT", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: false),
                    Type = table.Column<int>(type: "INTEGER", nullable: false),
                    Status = table.Column<int>(type: "INTEGER", nullable: false),
                    Priority = table.Column<int>(type: "INTEGER", nullable: false),
                    StoryPoints = table.Column<int>(type: "INTEGER", nullable: false),
                    AssigneeId = table.Column<string>(type: "TEXT", nullable: true),
                    CreatorId = table.Column<string>(type: "TEXT", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "TEXT", nullable: false),
                    ProjectId = table.Column<int>(type: "INTEGER", nullable: false),
                    SprintId = table.Column<int>(type: "INTEGER", nullable: true),
                    ParentIssueId = table.Column<int>(type: "INTEGER", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Issues", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Issues_Issues_ParentIssueId",
                        column: x => x.ParentIssueId,
                        principalTable: "Issues",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Issues_Projects_ProjectId",
                        column: x => x.ProjectId,
                        principalTable: "Projects",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Issues_Sprints_SprintId",
                        column: x => x.SprintId,
                        principalTable: "Sprints",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateTable(
                name: "Comments",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    IssueId = table.Column<int>(type: "INTEGER", nullable: false),
                    UserId = table.Column<string>(type: "TEXT", nullable: false),
                    Content = table.Column<string>(type: "TEXT", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Comments", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Comments_Issues_IssueId",
                        column: x => x.IssueId,
                        principalTable: "Issues",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Workspaces",
                columns: new[] { "Id", "CreatedAt", "Name" },
                values: new object[] { 1, new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc), "SprintFlow Workspace" });

            migrationBuilder.InsertData(
                table: "Projects",
                columns: new[] { "Id", "Name", "WorkspaceId" },
                values: new object[] { 1, "SprintFlow Platform Project", 1 });

            migrationBuilder.InsertData(
                table: "Issues",
                columns: new[] { "Id", "AssigneeId", "CreatedAt", "CreatorId", "Description", "ParentIssueId", "Priority", "ProjectId", "SprintId", "Status", "StoryPoints", "Title", "Type", "UpdatedAt" },
                values: new object[] { 6, null, new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc), "user-1", "Design the front-end burndown visualizer in the backlog.", null, 0, 1, null, 0, 5, "Create Burndown chart component", 1, new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc) });

            migrationBuilder.InsertData(
                table: "Sprints",
                columns: new[] { "Id", "EndDate", "IsActive", "IsCompleted", "Name", "ProjectId", "StartDate" },
                values: new object[] { 1, new DateTime(2026, 7, 11, 0, 0, 0, 0, DateTimeKind.Utc), true, false, "Sprint 1", 1, new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc) });

            migrationBuilder.InsertData(
                table: "Issues",
                columns: new[] { "Id", "AssigneeId", "CreatedAt", "CreatorId", "Description", "ParentIssueId", "Priority", "ProjectId", "SprintId", "Status", "StoryPoints", "Title", "Type", "UpdatedAt" },
                values: new object[,]
                {
                    { 1, "user-1", new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc), "user-2", "Configure Clean Architecture, EF Core, Hot Chocolate, and SignalR.", null, 2, 1, 1, 1, 8, "Set up Project Architecture", 1, new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 4, "user-3", new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc), "user-1", "Add real-time board movement notifications via BoardHub.", null, 2, 1, 1, 0, 5, "Setup SignalR BoardHub", 1, new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc) }
                });

            migrationBuilder.InsertData(
                table: "Comments",
                columns: new[] { "Id", "Content", "CreatedAt", "IssueId", "UserId" },
                values: new object[,]
                {
                    { 1, "Great start, looking forward to the core architecture!", new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc), 1, "user-2" },
                    { 2, "Base projects created, setting up EF Core now.", new DateTime(2026, 6, 27, 2, 0, 0, 0, DateTimeKind.Utc), 1, "user-1" },
                    { 3, "I will look into SignalR hub configuration.", new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc), 4, "user-3" }
                });

            migrationBuilder.InsertData(
                table: "Issues",
                columns: new[] { "Id", "AssigneeId", "CreatedAt", "CreatorId", "Description", "ParentIssueId", "Priority", "ProjectId", "SprintId", "Status", "StoryPoints", "Title", "Type", "UpdatedAt" },
                values: new object[,]
                {
                    { 2, "user-1", new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc), "user-2", "Implement Workspace, Project, Sprint, Issue, and Comment classes.", 1, 1, 1, 1, 3, 3, "Define Domain Entities", 2, new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 3, "user-2", new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc), "user-2", "Write migrations and seeding logic for SQLite database.", 1, 2, 1, 1, 1, 3, "Configure SQLite Database", 2, new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc) },
                    { 5, "user-3", new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc), "user-1", "Resolve WebSocket connection drop during board updates.", 4, 2, 1, 1, 0, 2, "Fix SignalR connection issue", 3, new DateTime(2026, 6, 27, 0, 0, 0, 0, DateTimeKind.Utc) }
                });

            migrationBuilder.CreateIndex(
                name: "IX_Comments_IssueId",
                table: "Comments",
                column: "IssueId");

            migrationBuilder.CreateIndex(
                name: "IX_Issues_ParentIssueId",
                table: "Issues",
                column: "ParentIssueId");

            migrationBuilder.CreateIndex(
                name: "IX_Issues_ProjectId",
                table: "Issues",
                column: "ProjectId");

            migrationBuilder.CreateIndex(
                name: "IX_Issues_SprintId",
                table: "Issues",
                column: "SprintId");

            migrationBuilder.CreateIndex(
                name: "IX_Projects_WorkspaceId",
                table: "Projects",
                column: "WorkspaceId");

            migrationBuilder.CreateIndex(
                name: "IX_Sprints_ProjectId",
                table: "Sprints",
                column: "ProjectId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Comments");

            migrationBuilder.DropTable(
                name: "Issues");

            migrationBuilder.DropTable(
                name: "Sprints");

            migrationBuilder.DropTable(
                name: "Projects");

            migrationBuilder.DropTable(
                name: "Workspaces");
        }
    }
}
