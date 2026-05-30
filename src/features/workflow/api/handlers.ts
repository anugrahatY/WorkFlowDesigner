import type { AutomationAction } from '../types/api';

export const automationsRoute = '/automations';
export const simulateRoute = '/simulate';

export const automationFixtures: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'create_ticket', label: 'Create Helpdesk Ticket', params: ['queue', 'priority'] },
];
