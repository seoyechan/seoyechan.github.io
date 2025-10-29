import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Input, Select, Button } from '@/components/ui';
import { CommonCode } from '@/types/api';

export interface ProductFilterProps {
  onFilter?: (filters: ProductFilterValues) => void;
  onReset?: () => void;
  loading?: boolean;
  categories?: CommonCode[];
  subCategories?: CommonCode[];
  className?: string;
}

export interface ProductFilterValues {
  keyword?: string;
  groupCode?: string;
  subgroupCode?: string;
  statusCode?: string;
}

/**
 * 상품 필터 컴포넌트
 * @param onFilter 필터 적용 핸들러
 * @param onReset 필터 초기화 핸들러
 * @param loading 로딩 상태
 * @param categories 카테고리 목록
 * @param subCategories 서브 카테고리 목록
 */
export const ProductFilter = ({
  onFilter,
  onReset,
  loading = false,
  categories = [],
  subCategories = [],
  className
}: ProductFilterProps) => {
  const [filters, setFilters] = useState<ProductFilterValues>({
    keyword: '',
    groupCode: '',
    subgroupCode: '',
    statusCode: ''
  });

  // 상품 상태 옵션
  const statusOptions = [
    { value: '', label: '전체 상태' },
    { value: '201001', label: '신상품' },
    { value: '201002', label: '단종예정' },
    { value: '201003', label: '일시품절' },
    { value: '201005', label: '일반판매' }
  ];

  const categoryOptions = [
    { value: '', label: '전체 카테고리' },
    ...categories.map(cat => ({
      value: cat.commondtlCode,
      label: cat.commondtlName
    }))
  ];

  const subCategoryOptions = [
    { value: '', label: '전체 세부품목' },
    ...subCategories.map(sub => ({
      value: sub.commondtlCode,
      label: sub.commondtlName
    }))
  ];

  const updateFilter = (key: keyof ProductFilterValues, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSearch = () => {
    onFilter?.(filters);
  };

  const handleReset = () => {
    const resetFilters = {
      keyword: '',
      groupCode: '',
      subgroupCode: '',
      statusCode: ''
    };
    
    setFilters(resetFilters);
    onReset?.();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const filterClasses = cn(
    'bg-white border border-gray-200 rounded-lg p-4',
    className
  );

  return (
    <div className={filterClasses}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 items-end">
        {/* 검색어 */}
        <div className="lg:col-span-2">
          <Input
            label="상품명 검색"
            placeholder="상품명을 입력하세요"
            value={filters.keyword}
            onChange={(e) => updateFilter('keyword', e.target.value)}
            onKeyPress={handleKeyPress}
          />
        </div>

        {/* 카테고리 */}
        <div>
          <Select
            label="카테고리"
            value={filters.groupCode}
            options={categoryOptions}
            onChange={(value) => updateFilter('groupCode', value)}
          />
        </div>

        {/* 세부품목 */}
        <div>
          <Select
            label="세부품목"
            value={filters.subgroupCode}
            options={subCategoryOptions}
            onChange={(value) => updateFilter('subgroupCode', value)}
            disabled={!filters.groupCode}
          />
        </div>

        {/* 상품상태 */}
        <div>
          <Select
            label="상품상태"
            value={filters.statusCode}
            options={statusOptions}
            onChange={(value) => updateFilter('statusCode', value)}
          />
        </div>

        {/* 액션 버튼들 */}
        <div className="flex gap-2">
          <Button
            variant="primary"
            onClick={handleSearch}
            loading={loading}
            className="flex-1"
          >
            검색
          </Button>
          <Button
            variant="secondary"
            onClick={handleReset}
            disabled={loading}
          >
            초기화
          </Button>
        </div>
      </div>
    </div>
  );
};