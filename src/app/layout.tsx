import { StaticContextProvider } from '@/context/static-context';
import ThemeRegister from '@/theme/theme-register';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StaticContextProvider>
      <ThemeRegister>{children}</ThemeRegister>
    </StaticContextProvider>
  );
}
