import React from 'react';

export interface Project {
  id: string;
  title: string;
  client: string;
  work: string;
  color: 'green' | 'yellow' | 'orange' | 'purple';
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  role: string;
  duration: string;
  tools: string[];
}
