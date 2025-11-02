import React, { useState, useEffect } from 'react';
import { InventoryStatus } from '@/components/feature/InventoryStatus';
import { Pagination } from '@/components/feature/Pagination';
import { InventoryItem as UIInventoryItem } from '@/components/feature/InventoryStatus/InventoryStatus';
import { apiClient } from '@/lib/api';
import { InventoryProduct, InventoryItem } from '@/types/api';

export default function InventoryPage() {
  
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<InventoryItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedMainCategory, setSelectedMainCategory] = useState('전체');
  const [selectedSubCategory, setSelectedSubCategory] = useState('전체');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  // 서버 데이터를 UI 형식으로 변환하는 함수
  // 서버에서 이미 옵션별로 펼쳐진 형태로 데이터를 반환하므로 그대로 변환
  const transformServerDataToUI = (products: InventoryProduct[]): InventoryItem[] => {
    const items: InventoryItem[] = [];
    let itemCode = 1;

    products.forEach(product => {
      // 서버에서 이미 옵션별로 펼쳐진 형태로 반환되므로 직접 변환
      items.push({
        itemCode: itemCode++,
        prodCode: product.prodCode,
        prodName: product.prodName,
        mainCategory: product.groupName, // 대분류
        subCategory: product.subgroupName, // 소분류
        imageUrl: product.imageUrl,
        colorName: product.colorName,
        sizeName: product.sizeName,
        stockQty: product.stockQty,
        costPrice: product.costPrice,
        remarks: product.stockStatus,
        // 추가 저장 필드들
        comCode: product.comCode,
        comName: product.comName,
        groupCode: product.groupCode,
        subgroupCode: product.subgroupCode,
        brandCode: product.brandCode,
        brandName: product.brandName,
        materialCode: product.materialCode,
        materialName: product.materialName,
        assemblyRequired: product.assemblyRequired,
        assemblyRequiredName: product.assemblyRequiredName,
        baseAssemblyCost: product.baseAssemblyCost,
        statusCode: product.statusCode,
        statusName: product.statusName,
        companyProdCode: product.companyProdCode,
        optionCode: product.optionCode,
        colorCode: product.colorCode,
        sizeCode: product.sizeCode,
        assemblyCost: product.assemblyCost,
        stockStatus: product.stockStatus,
        regiUser: product.regiUser,
        regiDate: product.regiDate,
        modiUser: product.modiUser,
        modiDate: product.modiDate
      });
    });

    return items;
  };

  // 서버에서 재고 데이터 가져오기
  const fetchInventoryData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await apiClient.getInventory({
        size: 100 // 일단 100개로 제한
      });

      if (response.responseCode === 1) {
        const transformedData = transformServerDataToUI(response.data);
        setInventoryItems(transformedData);
        setFilteredItems(transformedData);
      } else {
        setError(response.responseMsg || '데이터를 가져오는데 실패했습니다.');
      }
    } catch (err: any) {
      console.error('재고 데이터 조회 실패:', err);
      setError(err.response?.data?.responseMsg || '서버 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    // 서버에서 실제 데이터 가져오기
    fetchInventoryData();
  }, []);

  useEffect(() => {
    let filtered = inventoryItems;

    // 검색 필터
    if (searchKeyword) {
      filtered = filtered.filter(item =>
        item.prodName.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        item.mainCategory.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        item.subCategory.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        item.colorName.toLowerCase().includes(searchKeyword.toLowerCase())
      );
    }

    // 대분류 필터
    if (selectedMainCategory !== '전체') {
      filtered = filtered.filter(item => item.mainCategory === selectedMainCategory);
    }

    // 소분류 필터
    if (selectedSubCategory !== '전체') {
      filtered = filtered.filter(item => item.subCategory === selectedSubCategory);
    }

    setFilteredItems(filtered);
    setCurrentPage(1);
  }, [searchKeyword, selectedMainCategory, selectedSubCategory, inventoryItems]);

  const handleItemClick = (itemCode: number) => {
    console.log('Item clicked:', itemCode);
    // 상품 상세 페이지로 이동하거나 모달 표시
  };

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredItems.slice(startIndex, endIndex);

  const stockStats = {
    total: filteredItems.length,
    outOfStock: filteredItems.filter(item => item.stockQty === 0).length,
    lowStock: filteredItems.filter(item => item.stockQty > 0 && item.stockQty <= 10).length,
    normal: filteredItems.filter(item => item.stockQty > 10).length
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">재고현황</h1>
              <p className="text-sm text-gray-600 mt-1">
                상품별 재고 수량과 상태를 확인할 수 있습니다.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="px-6 py-4">
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">전체 상품</p>
                  <p className="text-2xl font-bold text-gray-900">{stockStats.total}</p>
                </div>
                <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">품절</p>
                  <p className="text-2xl font-bold text-red-600">{stockStats.outOfStock}</p>
                </div>
                <div className="h-8 w-8 bg-red-100 rounded-full flex items-center justify-center">
                  <svg className="h-4 w-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">재고부족</p>
                  <p className="text-2xl font-bold text-yellow-600">{stockStats.lowStock}</p>
                </div>
                <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <svg className="h-4 w-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">여유</p>
                  <p className="text-2xl font-bold text-green-600">{stockStats.normal}</p>
                </div>
                <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="px-6 py-4 bg-white border-b border-gray-200">
          <div className="flex items-center gap-4">
            {/* 대분류 드롭다운 */}
            <select
              value={selectedMainCategory}
              onChange={(e) => setSelectedMainCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="전체">전체</option>
              <option value="의자">의자</option>
              <option value="테이블">테이블</option>
              <option value="소파">소파</option>
              <option value="바체어">바체어</option>
            </select>

            {/* 소분류 드롭다운 */}
            <select
              value={selectedSubCategory}
              onChange={(e) => setSelectedSubCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="전체">전체</option>
              <option value="철제의자">철제의자</option>
              <option value="스틸체어">스틸체어</option>
              <option value="테이블">테이블</option>
              <option value="1인소파">1인소파</option>
              <option value="철제바체어">철제바체어</option>
            </select>

            {/* 검색 입력 필드 */}
            <input
              type="text"
              placeholder="검색어"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

            {/* 검색 버튼 */}
            <button
              onClick={() => {
                // 검색 로직은 useEffect에서 처리됨
              }}
              className="px-6 py-2 bg-[#8B4513] text-white rounded-md hover:bg-[#6B3410] transition-colors duration-200 font-medium"
            >
              검색
            </button>
          </div>
        </div>

        {/* Inventory List */}
        <div className="flex-1 px-6 py-4">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8B4513] mx-auto mb-4"/>
                <p className="text-gray-600">재고 데이터를 불러오는 중...</p>
              </div>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-red-700 font-medium">오류 발생</span>
              </div>
              <p className="text-red-600 mb-4">{error}</p>
              <button
                onClick={fetchInventoryData}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                다시 시도
              </button>
            </div>
          ) : (
            <>
              <InventoryStatus
                items={currentItems}
                onItemClick={handleItemClick}
                className="mb-6"
              />

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
