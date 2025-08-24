import React from 'react';
import { createPortal } from 'react-dom';

const PortalComponent = ({ children, node, header, footer }) => {
  return createPortal(children, node, header, footer);
};

export default PortalComponent;
