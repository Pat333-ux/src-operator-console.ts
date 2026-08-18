// Beast-System-3-Console/src/operator-console.ts

import { BeastDeploymentScaffold } from "../deploy/deployment-scaffold";
import { OrchestrationCycle } from "../orchestration/orchestration-shell";

export interface ConsoleView {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export class BeastOperatorConsole {
  private views: ConsoleView[] = [];

  constructor(private scaffold: BeastDeploymentScaffold) {}

  public renderCycle(cycle: OrchestrationCycle): ConsoleView {
    const content = [
      `Identity: ${cycle.identityId}`,
      `Global Priority: ${cycle.global.priority.toFixed(2)}`,
      `Compliance Route: ${cycle.compliance.route}`,
      `LUCR Level: ${cycle.lucr.level}`,
      `Constitutional: ${cycle.constitution.compliant ? "Aligned" : "Violated"}`,
      `Influence Adjusted: ${cycle.runtime.adjustedWeight.toFixed(2)}`,
      `Telemetry Global Priority: ${cycle.telemetry.metrics.globalPriority.toFixed(2)}`,
      `Integrity Alerts: ${cycle.integrity.length}`,
      `Audit Findings: ${cycle.audit.length}`,
      `Event Stream Records: ${cycle.stream.length}`,
      `Archive Records: ${cycle.archive.length}`,
    ].join("\n");

    const view: ConsoleView = {
      id: `view_${Date.now()}`,
      title: `Governance Cycle ${cycle.id}`,
      content,
      createdAt: new Date().toISOString(),
    };

    this.views.push(view);
    return view;
  }

  public renderSummary(): ConsoleView {
    const content = this.views
      .slice(-10)
      .map((v) => `${v.title} — ${v.createdAt}`)
      .join("\n");

    const view: ConsoleView = {
      id: `summary_${Date.now()}`,
      title: "Recent Console Views",
      content,
      createdAt: new Date().toISOString(),
    };

    this.views.push(view);
    return view;
  }

  public execute(identityId: string): ConsoleView {
    const cycle = this.scaffold.shell.execute(identityId);
    return this.renderCycle(cycle);
  }

  public listViews(): ConsoleView[] {
    return this.views.slice(-50);
  }

  public summarize(view: ConsoleView): string {
    return `ConsoleView ${view.id}: ${view.title}`;
  }
}

export function createBeastOperatorConsole(
  scaffold: BeastDeploymentScaffold
): BeastOperatorConsole {
  return new BeastOperatorConsole(scaffold);
}
