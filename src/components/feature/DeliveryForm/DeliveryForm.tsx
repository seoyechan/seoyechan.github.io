import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button, Input, Select } from '@/components/ui';
import { DeliveryFormData, Order } from '@/types/api';

export interface DeliveryFormProps {
  order: Order;
  onSubmit?: (data: DeliveryFormData) => Promise<void>;
  onCancel?: () => void;
  className?: string;
}

export const DeliveryForm = ({
  order,
  onSubmit,
  onCancel,
  className
}: DeliveryFormProps) => {
  const [formData, setFormData] = useState<DeliveryFormData>({
    orderCode: order.orderCode,
    deliveryCompany: '',
    trackingNumber: '',
    deliveryDate: '',
    driverName: '',
    driverPhone: '',
    memo: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof DeliveryFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.deliveryCompany || !formData.trackingNumber || !formData.deliveryDate) {
      alert('배송업체, 송장번호, 배송일을 모두 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit?.(formData);
    } catch (error) {
      console.error('배송 등록 실패:', error);
      alert('배송 등록 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const deliveryCompanies = [
    { value: 'cj', label: 'CJ대한통운' },
    { value: 'lotte', label: '롯데택배' },
    { value: 'hanjin', label: '한진택배' },
    { value: 'roadplus', label: '로드플러스' },
    { value: 'kdexp', label: '경동택배' },
    { value: 'chunil', label: '천일택배' },
    { value: 'direct', label: '직접 배송' }
  ];

  const containerClasses = cn(
    'max-w-2xl mx-auto',
    className
  );

  return (
    <div className={containerClasses}>
      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">배송 정보 등록</h2>
          <p className="text-sm text-gray-600 mt-1">
            주문번호: {order.orderCode}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-3">주문 정보</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">주문자:</span>
                <span className="ml-2 font-medium">{order.orderBy}</span>
              </div>
              <div>
                <span className="text-gray-600">주문일:</span>
                <span className="ml-2 font-medium">{new Date(order.orderDate).toLocaleDateString('ko-KR')}</span>
              </div>
              <div>
                <span className="text-gray-600">배송지:</span>
                <span className="ml-2 font-medium">{order.deliveryAddress}</span>
              </div>
              <div>
                <span className="text-gray-600">총 금액:</span>
                <span className="ml-2 font-medium text-[#8B4513]">
                  {order.totalAmount.toLocaleString()}원
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                배송업체 <span className="text-red-500">*</span>
              </label>
              <Select
                options={deliveryCompanies}
                value={formData.deliveryCompany}
                onChange={(value) => handleInputChange('deliveryCompany', value)}
                placeholder="배송업체를 선택하세요"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                송장번호 <span className="text-red-500">*</span>
              </label>
              <Input
                type="text"
                value={formData.trackingNumber}
                onChange={(e) => handleInputChange('trackingNumber', e.target.value)}
                placeholder="송장번호를 입력하세요"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              배송일 <span className="text-red-500">*</span>
            </label>
            <Input
              type="date"
              value={formData.deliveryDate}
              onChange={(e) => handleInputChange('deliveryDate', e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                기사명
              </label>
              <Input
                type="text"
                value={formData.driverName}
                onChange={(e) => handleInputChange('driverName', e.target.value)}
                placeholder="배송기사 이름"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                기사 연락처
              </label>
              <Input
                type="tel"
                value={formData.driverPhone}
                onChange={(e) => handleInputChange('driverPhone', e.target.value)}
                placeholder="010-0000-0000"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              배송 메모
            </label>
            <textarea
              value={formData.memo}
              onChange={(e) => handleInputChange('memo', e.target.value)}
              placeholder="배송 관련 특이사항이나 메모를 입력하세요"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B4513] focus:border-transparent resize-none"
            />
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              취소
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? '등록 중...' : '배송 등록'}
            </Button>
          </div>
        </form>
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <svg className="h-5 w-5 text-blue-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">배송 등록 안내</h3>
            <div className="mt-2 text-sm text-blue-700">
              <ul className="list-disc list-inside space-y-1">
                <li>배송업체와 송장번호는 필수 입력 항목입니다.</li>
                <li>배송일은 실제 출고일 또는 예상 배송일을 입력해주세요.</li>
                <li>배송 등록 후 고객에게 자동으로 배송 정보가 전달됩니다.</li>
                <li>배송 정보는 등록 후에도 수정 가능합니다.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};