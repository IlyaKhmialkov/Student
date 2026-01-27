import { COLORS } from '@/src/constants/theme';
import { memo } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import PaginationItem from '../../components/PaginationItem/PaginationItem';
import images from '../../constants/images';
import {
  arrowsGaps,
  firstPageNumber,
  paginationGaps,
} from '../../constants/paginationSettings';
import { IPagination } from '../../types/serverAPITypes';

interface IProps {
  pagination: IPagination;
  handleChangePage: (count: number) => void;
}

const Pagination = ({ pagination, handleChangePage }: IProps) => {
  const handlePrevClick = () => {
    handleChangePage(arrowsGaps.back);
  };

  const handleNextClick = () => {
    handleChangePage(arrowsGaps.forward);
  };

  return (
    <View style={styles.pagination}>
      <View style={styles.wrapper}>
        {pagination.current_page > firstPageNumber && (
          <TouchableOpacity
            style={styles.arrowBtn}
            onPress={handlePrevClick}
            activeOpacity={0.6}
          >
            <Image
              source={images.arrowBack}
              style={styles.arrowIcon}
              tintColor={COLORS.primary}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
        {paginationGaps.map((gap) => {
          const page = pagination.current_page + gap;
          if (page >= firstPageNumber && page <= pagination.total_pages) {
            return (
              <PaginationItem
                key={gap}
                page={page}
                gap={gap}
                handleChangePageCallback={handleChangePage}
              />
            );
          }
          return null;
        })}
        {pagination.current_page < pagination.total_pages && (
          <TouchableOpacity
            style={styles.arrowBtn}
            onPress={handleNextClick}
            activeOpacity={0.6}
          >
            <Image
              source={images.arrowForward}
              style={styles.arrowIcon}
              tintColor={COLORS.primary}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  pagination: {
    marginTop: 24,
    paddingBottom: 10,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  arrowBtn: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowIcon: {
    width: 20,
    height: 20,
  },
});

export default memo(Pagination);
