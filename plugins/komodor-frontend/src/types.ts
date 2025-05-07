import { ChangeEvent, ReactNode } from 'react';

export type Dictionary = Record<string, any>;

export type HealthRisk = {
  checkType: string;
  createdAt: number | string;
  id: string;
  komodorUid: string;
  lastEvaluatedAt: number | string;
  link: URL;
  severity: 'low' | 'medium' | 'high';
  status: 'open' | 'closed';
  supportingData: Dictionary;
};

export interface KomodorService {
  service: string;
  cluster: string;
  namespace: string;
  kind: string;
  link: URL;
  status: 'healthy' | 'unhealthy';
}

export interface KomodorDrawerProps {
  object: Dictionary;
  renderObject: (obj: Dictionary) => object;
  buttonVariant?: 'h5' | 'subtitle2';
  kind: string;
  expanded?: boolean;
  title?: string;
  children?: ReactNode;
}

export interface KomodorDrawerContentProps {
  toggleDrawer: (e: ChangeEvent<{}>, isOpen: boolean) => void;
  object: Dictionary;
  renderObject: (obj: Dictionary) => object;
  kind: string;
  title?: string;
}
