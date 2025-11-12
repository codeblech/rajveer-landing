import { ReactNode } from 'react';

interface RouteTransitionProps {
  children: ReactNode;
}

const RouteTransition = ({ children }: RouteTransitionProps) => {
  return (
    <div className="animate-blur-in">
      {children}
    </div>
  );
};

export default RouteTransition;
