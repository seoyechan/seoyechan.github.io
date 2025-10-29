import React, { useCallback, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { useApi } from '@/hooks/useApi';
import { apiClient } from '@/lib/api';

export interface ProductBulkUploadProps {
  className?: string;
  uploadEndpoint?: string;
  templateUrl?: string;
}

export const ProductBulkUpload = ({
  className,
  uploadEndpoint = '/importer/products/bulk/upload',
  templateUrl = '/templates/product-bulk-template.xlsx'
}: ProductBulkUploadProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { execute, loading } = useApi<{ importedCount: number }>({
    showSuccessToast: true,
    successMessage: '상품 일괄 등록이 완료되었습니다.'
  });

  const handleSelectClick = () => inputRef.current?.click();

  const onDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      const file = event.dataTransfer.files[0];
      if (validateExcel(file)) setSelectedFile(file);
    }
  }, []);

  const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(true);
  };

  const onDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && validateExcel(file)) setSelectedFile(file);
  };

  const validateExcel = (file: File) => {
    const allowed = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'];
    const ok = allowed.includes(file.type) || file.name.endsWith('.xlsx') || file.name.endsWith('.xls');
    if (!ok) alert('엑셀 파일(.xlsx, .xls)만 업로드 가능합니다.');
    return ok;
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert('업로드할 엑셀 파일을 선택해주세요.');
      return;
    }

    await execute(() => apiClient.upload(uploadEndpoint, selectedFile, 'product-bulk'));
    setSelectedFile(null);
  };

  const handleTemplateDownload = () => {
    const link = document.createElement('a');
    link.href = templateUrl;
    link.download = '';
    link.click();
  };

  const containerClasses = cn('space-y-6', className);

  return (
    <div className={containerClasses}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={cn('rounded-xl border', 'bg-white p-6 shadow-sm')}>
          <p className="text-sm font-medium text-gray-700 mb-3">재고 등록 방법 선택</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-[#8B4513] text-white p-6 text-center">
              <div className="text-2xl mb-2">X</div>
              <div className="font-semibold">엑셀 업로드</div>
            </div>
            <div className="rounded-lg bg-gray-600 text-white p-6 text-center opacity-60">
              <div className="text-2xl mb-2">⌨️</div>
              <div className="font-semibold">수동 입력</div>
            </div>
          </div>
        </div>

        <div className={cn('rounded-xl border', 'bg-white p-6 shadow-sm')}> 
          <p className="text-sm font-medium text-gray-700 mb-3">엑셀 업로드 가이드</p>
          <ol className="list-decimal list-inside text-sm text-gray-600 space-y-1">
            <li>제공된 템플릿을 다운로드 받아 사용하세요.</li>
            <li>상품코드, 상품명, 카테고리, 수량 등을 정확히 입력하세요.</li>
            <li>헤더 컬럼의 위치에 맞게 데이터를 입력하세요.</li>
            <li>빈 행이나 잘못된 데이터가 없는지 확인하세요.</li>
            <li>여러번에 걸쳐서도 등록이 가능합니다.</li>
            <li>완성되시면 기존 등록된 데이터는 모두 대체됩니다.</li>
          </ol>
          <div className="mt-4">
            <Button variant="secondary" onClick={handleTemplateDownload}>
              템플릿 다운로드
            </Button>
          </div>
        </div>
      </div>

      <div
        className={cn(
          'rounded-xl border-2 border-dashed p-10 text-center bg-white',
          dragActive ? 'border-[#8B4513] bg-[#8B4513]/5' : 'border-gray-300'
        )}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <div className="text-4xl mb-2">☁️</div>
        <p className="text-gray-700">엑셀 파일을 드래그하여 업로드하세요.</p>
        <p className="text-sm text-gray-500 mt-1">지원 형식: .xlsx, .xls</p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls"
            className="hidden"
            onChange={onFileChange}
          />
          <Button onClick={handleSelectClick} disabled={loading}>
            파일 선택
          </Button>
          <Button onClick={handleUpload} disabled={!selectedFile || loading}>
            {loading ? '업로드 중...' : '업로드 실행'}
          </Button>
        </div>

        {selectedFile && (
          <p className="mt-3 text-sm text-gray-600">선택된 파일: {selectedFile.name}</p>
        )}
      </div>
    </div>
  );
};



