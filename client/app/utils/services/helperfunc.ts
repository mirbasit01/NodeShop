export const isOptionDisabled = (currentStatus: string, optionValue: string) => {
    if (currentStatus === 'delivered' || currentStatus === 'cancelled') return true;
    if (currentStatus === 'shipped' && (optionValue === 'pending' || optionValue === 'confirmed')) return true;
    if (currentStatus === 'confirmed' && optionValue === 'pending') return true;
    return false;
  };