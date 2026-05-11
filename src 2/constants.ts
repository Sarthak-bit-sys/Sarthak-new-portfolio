import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'ai-study-paths',
    title: 'Helping Students Revise Smarter with AI-Guided Study Paths',
    client: 'Organic',
    work: 'UX Design · AI Integration',
    color: 'green',
    description: 'A platform designed to personalize the learning experience by analyzing student performance and creating dynamic revision schedules.',
    challenge: 'Students often feel overwhelmed by the volume of content they need to revise, leading to inefficient study habits and burnout.',
    solution: 'Implemented an AI engine that breaks down large subjects into manageable "knowledge nodes" and predicts optimal review times using spaced repetition.',
    outcome: '35% increase in student engagement and a 20% improvement in mock exam scores across pilot schools.',
    role: 'Lead UX Designer',
    duration: '4 Months',
    tools: ['Figma', 'React', 'OpenAI API', 'Tailwind CSS']
  },
  {
    id: 'textile-inventory',
    title: 'Solving Inventory & Source Tracking for Textile Businesses',
    client: 'F&B',
    work: 'Product Design · B2B Platform',
    color: 'yellow',
    description: 'A comprehensive supply chain management tool for textile manufacturers to track raw materials from source to shelf.',
    challenge: 'Textile supply chains are notoriously opaque, making it difficult for brands to verify sustainable sourcing and manage inventory leaks.',
    solution: 'Designed a cloud-based dashboard with real-time tracking, barcode integration, and automated reordering alerts based on production flow.',
    outcome: 'Reduced inventory wastage by 15% and cut sourcing verification time from 3 days to 2 hours.',
    role: 'Product Designer',
    duration: '6 Months',
    tools: ['Figma', 'Adobe XD', 'D3.js', 'ERP Integration']
  },
  {
    id: 'booking-efficiency',
    title: 'Saving ~2 Minutes per Booking to Help Agents Handle More Bookings',
    client: 'Rumanda',
    work: 'UX/UI Design · Process Optimization',
    color: 'orange',
    description: 'An internal tool redesign for travel agents aimed at streamlining the traditional multi-step booking process.',
    challenge: 'Agents were navigating through 7 different screens and manual entry forms for a single booking, causing high fatigue and slow turnaround.',
    solution: 'Consolidated the workflow into a single-page reactive interface with smart defaults and integrated passenger profiles.',
    outcome: 'Average booking time reduced from 5.5 minutes to 3.2 minutes, allowing agents to handle 40% more volume.',
    role: 'UX Designer',
    duration: '3 Months',
    tools: ['Figma', 'User Research', 'Hotjar', 'Framer']
  },
  {
    id: 'landing-conversions',
    title: 'Increasing Conversions by Redesigning the Landing Experience',
    client: 'T&B',
    work: 'Visual Design · Conversion Optimization',
    color: 'purple',
    description: 'A complete overhaul of the direct-to-consumer landing page focusing on narrative-driven design and clear value propositions.',
    challenge: 'The existing landing page had a high bounce rate (65%) due to cluttered information and a lack of clear visual hierarchy.',
    solution: 'Adopted a minimal, "moody" aesthetic with high-quality product photography and a restructured scroll path that answers user questions intuitively.',
    outcome: 'Conversion rate increased from 1.2% to 3.8% within the first month post-launch.',
    role: 'UI/UX Lead',
    duration: '2 Months',
    tools: ['Figma', 'A/B Testing', 'Webflow', 'Principle']
  }
];
