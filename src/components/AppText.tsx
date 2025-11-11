import React, { ReactNode } from 'react';
import { Text, TextProps } from 'react-native';
import { styles } from './AppText.styles';

interface AppTextProps extends TextProps {
  children: ReactNode;
  weight?: 'regular' | 'bold';
}

const AppText = ({ 
  children, 
  weight = 'regular',
  style, 
  ...rest
}: AppTextProps) => {

  const textStyle = weight === 'bold' ? styles.bold : styles.regular;

  return (
    <Text style={[textStyle, style]} {...rest}>
      {children}
    </Text>
  );
};

export default AppText;