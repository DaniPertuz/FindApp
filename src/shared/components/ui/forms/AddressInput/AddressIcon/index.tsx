import React, { FC, useContext } from 'react';
import { ThemeContext } from '@/app/providers/ThemeContext';
import { CustomImage } from '@/shared/components/ui/typography';
import { getIconUrl } from '@/shared/utils/get-icon-url';
import { useStyles } from '../../styles';

const AddressIcon: FC = () => {
  const { inputIcon } = useStyles();
  const { currentTheme } = useContext(ThemeContext);
  return (
    <CustomImage icon={getIconUrl('mall', currentTheme, true)} style={inputIcon} />
  );
};

export default AddressIcon;
