import { useInfiniteQuery } from '@tanstack/react-query'
import InfiniteScroll from 'react-infinite-scroll-component'
import { fetchCustomers } from '../api/mockCustomers'
import type { Customer } from '../api/mockCustomers'
import './CustomerList.css'

const CustomerList = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error
  } = useInfiniteQuery({
    queryKey: ['customers'],
    queryFn: fetchCustomers,
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  })

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading customers...</p>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="error-container">
        <p>Error: {error?.message || 'An error occurred'}</p>
      </div>
    )
  }

  const customers: Customer[] = data?.pages.flatMap((page) => page.data) ?? []
  const totalCount = customers.length

  return (
    <div className="customer-list-container">
      <div className="customer-stats">
        <p>Total customers loaded: {totalCount}</p>
      </div>
      
      <InfiniteScroll
        dataLength={customers.length}
        next={fetchNextPage}
        hasMore={hasNextPage ?? false}
        loader={
          <div className="loading-more">
            <div className="spinner small"></div>
            <p>Loading more customers...</p>
          </div>
        }
        endMessage={
          totalCount > 0 ? (
            <div className="end-message">
              <p>✨ All customers loaded!</p>
            </div>
          ) : null
        }
        scrollThreshold={0.9}
      >
        <div className="customer-grid">
          {customers.map((customer) => (
            <div key={customer.id} className="customer-card">
              <div className="customer-header">
                <h3>{customer.name}</h3>
                <span className="customer-id">#{customer.id}</span>
              </div>
              <div className="customer-details">
                <div className="detail-item">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{customer.email}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Phone:</span>
                  <span className="detail-value">{customer.phone}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Company:</span>
                  <span className="detail-value">{customer.company}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">City:</span>
                  <span className="detail-value">{customer.city}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Join Date:</span>
                  <span className="detail-value">{customer.joinDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </InfiniteScroll>
    </div>
  )
}

export default CustomerList

