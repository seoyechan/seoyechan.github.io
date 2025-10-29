import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button, Input, Select, Modal } from '@/components/ui';
import { CartItem as CartItemType, DeliveryAddress, PurchaseRequestFormData } from '@/types/api';
import { OrderSummary } from '../OrderSummary';

export interface PurchaseRequestFormProps {
  items: CartItemType[];
  onSubmit?: (data: PurchaseRequestFormData) => Promise<void>;
  onCancel?: () => void;
  deliveryAddresses?: DeliveryAddress[];
  className?: string;
}

export const PurchaseRequestForm = ({
  items,
  onSubmit,
  onCancel,
  deliveryAddresses = [],
  className
}: PurchaseRequestFormProps) => {
  const [formData, setFormData] = useState<Partial<PurchaseRequestFormData>>({
    deliveryDate: '',
    deliveryAddressCode: '',
    memo: '',
    items: items.map(item => ({
      itemCode: item.itemCode,
      qty: item.qty,
      unitPrice: item.unitPrice,
      assemblyCost: item.assemblyCost
    }))
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleInputChange = (field: keyof PurchaseRequestFormData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async () => {
    if (!formData.deliveryDate || !formData.deliveryAddressCode) {
      alert('배송일과 배송지를 선택해주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit?.(formData as PurchaseRequestFormData);
    } catch (error) {
      console.error('구매요청 실패:', error);
      alert('구매요청 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
      setShowConfirmModal(false);
    }
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const containerClasses = cn(
    'max-w-6xl mx-auto p-6',
    className
  );

  return (
    <>
      <div className={containerClasses}>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">구매요청서 작성</h1>
          <p className="text-gray-600">주문할 상품 정보를 확인하고 배송 정보를 입력해주세요.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">배송 정보</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    배송 희망일 <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="date"
                    value={formData.deliveryDate || ''}
                    min={getTomorrowDate()}
                    onChange={(e) => handleInputChange('deliveryDate', e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    배송지 선택 <span className="text-red-500">*</span>
                  </label>
                  <Select
                    options={[
                      { value: '', label: '배송지를 선택하세요' },
                      ...deliveryAddresses.map((address) => ({
                        value: address.deliveryAddressCode || '',
                        label: `${address.alias || '기본'} - ${address.address} ${address.addressDetail || ''}`
                      }))
                    ]}
                    value={formData.deliveryAddressCode || ''}
                    onChange={(value) => handleInputChange('deliveryAddressCode', value)}
                    placeholder="배송지를 선택하세요"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  요청사항
                </label>
                <textarea
                  value={formData.memo || ''}
                  onChange={(e) => handleInputChange('memo', e.target.value)}
                  placeholder="배송 시 요청사항이 있으면 입력해주세요."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B4513] focus:border-transparent resize-none"
                />
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">주문 상품 목록</h3>
              
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.itemCode} className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-b-0">
                    <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-lg overflow-hidden">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.prodName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 truncate">{item.prodName}</h4>
                      <div className="text-sm text-gray-500">
                        {item.colorName && <span>색상: {item.colorName}</span>}
                        {item.colorName && item.sizeName && <span className="mx-2">·</span>}
                        {item.sizeName && <span>사이즈: {item.sizeName}</span>}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm text-gray-600">수량: {item.qty.toLocaleString()}개</div>
                      <div className="font-semibold text-gray-900">
                        {(item.unitPrice * item.qty).toLocaleString()}원
                      </div>
                      {item.assemblyCost > 0 && (
                        <div className="text-sm text-gray-600">
                          + 조립비 {(item.assemblyCost * item.qty).toLocaleString()}원
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <OrderSummary
              items={items}
              onProceedToOrder={() => setShowConfirmModal(true)}
              isProcessing={isSubmitting}
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-4">
          <Button
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            취소
          </Button>
          <Button
            onClick={() => setShowConfirmModal(true)}
            disabled={isSubmitting || !formData.deliveryDate || !formData.deliveryAddressCode}
          >
            구매요청서 제출
          </Button>
        </div>
      </div>

      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="구매요청 확인"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            선택한 상품들로 구매요청을 진행하시겠습니까?
          </p>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm space-y-2">
              <div>
                <span className="font-medium">배송 희망일:</span> {formData.deliveryDate}
              </div>
              <div>
                <span className="font-medium">상품 개수:</span> {items.reduce((sum, item) => sum + item.qty, 0).toLocaleString()}개
              </div>
              <div>
                <span className="font-medium">총 금액:</span> {
                  items.reduce((sum, item) => sum + (item.unitPrice + item.assemblyCost) * item.qty, 0).toLocaleString()
                }원
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="secondary"
              onClick={() => setShowConfirmModal(false)}
              disabled={isSubmitting}
            >
              취소
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? '제출 중...' : '구매요청 제출'}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};