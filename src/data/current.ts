
export interface CurrentProject { name: string; description: string }

// Set to null to hide the box. When the project is done, add it to projects.ts.
export const currentProject: CurrentProject | null = {
  name: 'SupplyMind AI',
  description: 'An AI-powered supply chain intelligence platform.',
};

export const additionalProjects: CurrentProject[] = [
  {
    name: 'Business Data Management Capstone',
    description: 'A data-driven business intelligence solution for sales forecasting, inventory optimization, credit management, and logistics analysis.',
  },
  {
    name: 'Examination Management Portal',
    description: 'A web-based examination management system for institutions.',
  },
];
