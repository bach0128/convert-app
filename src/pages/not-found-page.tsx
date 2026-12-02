import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ROUTE_PATH } from '@/constants/routes';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-xl text-muted-foreground">
        Trang bạn tìm kiếm không tồn tại.
      </p>
      <Button asChild>
        <Link to={ROUTE_PATH.HOME}>Về trang chủ</Link>
      </Button>
    </div>
  );
}
