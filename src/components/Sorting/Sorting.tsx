import { Picker } from '@react-native-picker/picker';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS, FONTS, RADIUS } from '../../constants/theme';

interface IProps {
  sortOptions: string[];
  currentSortOptionIndex: number;
  handleChangeSorting: (index: number) => void;
}

const Sorting = ({
  sortOptions,
  currentSortOptionIndex,
  handleChangeSorting,
}: IProps) => {
  const onChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    handleChangeSorting(Number(event.target.value));
  };

  return (
    <View style={styles.selectWrapper}>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={currentSortOptionIndex}
          onValueChange={(itemValue) => handleChangeSorting(Number(itemValue))}
          style={styles.picker}
          mode="dropdown"
          dropdownIconColor={COLORS.primary}
        >
          {sortOptions.map((sortOption, index) => (
            <Picker.Item
              key={sortOption}
              label={sortOption}
              value={index}
              style={styles.pickerItem}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  selectWrapper: {
    marginTop: 16,
    alignItems: 'center',
    width: '100%',
  },
  pickerContainer: {
    width: 200,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    borderRadius: RADIUS.small,
    backgroundColor: 'white',
    overflow: 'hidden',
    height: 50,
    justifyContent: 'center',
  },
  picker: {
    width: '100%',
    color: COLORS.primary,
  },
  pickerItem: {
    fontSize: FONTS.sizeBase,
    color: COLORS.primary,
  },
});

export default Sorting;
