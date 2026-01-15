import React from 'react';

export enum AppView {
  HOME = 'HOME',
  QR_GENERATOR = 'QR_GENERATOR',
  RANDOM_PICKER = 'RANDOM_PICKER',
  TIMER = 'TIMER',
  DICE_ROLLER = 'DICE_ROLLER',
}

export interface ToolCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  color: string;
}

export interface Student {
  id: string;
  name: string;
}