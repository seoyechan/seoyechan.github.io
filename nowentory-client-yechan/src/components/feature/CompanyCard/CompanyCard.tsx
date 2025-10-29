import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui';
import { Company } from '@/types/api';

export interface CompanyCardProps {
  company: Company;
  onSelect?: (company: Company) => void;
  onViewDetails?: (companyCode: string) => void;
  selected?: boolean;
  showActions?: boolean;
  className?: string;
}

export const CompanyCard = ({
  company,
  onSelect,
  onViewDetails,
  selected = false,
  showActions = true,
  className
}: CompanyCardProps) => {
  const getCompanyTypeLabel = (type: string) => {
    switch (type) {
      case 'I':
        return '수입업체';
      case 'D':
        return '유통업체';
      default:
        return '알 수 없음';
    }
  };

  const getCompanyTypeColor = (type: string) => {
    switch (type) {
      case 'I':
        return 'bg-blue-100 text-blue-800';
      case 'D':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const cardClasses = cn(
    'bg-white border border-gray-200 rounded-lg p-4 transition-all duration-200',
    'hover:shadow-md cursor-pointer',
    selected && 'ring-2 ring-[#8B4513] border-[#8B4513]',
    className
  );

  return (
    <div 
      className={cardClasses}
      onClick={() => onSelect?.(company)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-gray-900 truncate">
              {company.companyName}
            </h3>
            <span className={cn(
              'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
              getCompanyTypeColor(company.companyType)
            )}>
              {getCompanyTypeLabel(company.companyType)}
            </span>
          </div>

          <div className="space-y-1 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>{company.ceoName}</span>
            </div>

            {company.address && (
              <div className="flex items-start gap-2">
                <svg className="h-4 w-4 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="line-clamp-2">{company.address}</span>
              </div>
            )}

            {company.phone && (
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{company.phone}</span>
              </div>
            )}

            {company.email && (
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="truncate">{company.email}</span>
              </div>
            )}
          </div>
        </div>

        {showActions && (
          <div className="flex-shrink-0 ml-4">
            <Button
              size="small"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails?.(company.companyCode);
              }}
            >
              상세보기
            </Button>
          </div>
        )}
      </div>

      {company.businessNumber && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex justify-between items-center text-xs text-gray-500">
            <span>사업자번호: {company.businessNumber}</span>
            {company.registrationDate && (
              <span>등록일: {new Date(company.registrationDate).toLocaleDateString('ko-KR')}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};