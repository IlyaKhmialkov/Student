import { Slot } from 'expo-router';
import MainLayout from '../../src/layouts/MainLayout/MainLayout';

export default function MainGroupLayout() {
  return (
    <MainLayout>
      <Slot />
    </MainLayout>
  );
}
