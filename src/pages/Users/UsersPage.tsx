// ============================================
// USERS PAGE - FIXED
// ============================================

import React, { useEffect, useState, useCallback } from 'react';
import {
  Eye,
  Trash2,
  Mail,
  Phone,
  MapPin,
  Building2,
  Calendar,
  Shield,
  UserX,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/common/Card';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import SearchInput from '../../components/common/SearchInput';
import Pagination from '../../components/common/Pagination';
import { TableSkeleton } from '../../components/common/Skeleton';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import useDebounce from '../../hooks/useDebounce';
import {
  fetchUsers,
  deleteUser,
  selectUsers,
  selectUsersStatus,
  selectUsersTotal,
  selectUsersCurrentPage,
  selectUsersPageSize,
  selectUsersSearchQuery,
  selectUserDeleteStatus,
  setCurrentPage,
  setPageSize,
  setSearchQuery,
  resetDeleteStatus,
} from '../../store/slices/usersSlice';
import { formatDate, getInitials, capitalize } from '../../utils/formatters';
import type { User, TableColumn } from '../../types';

const UsersPage: React.FC = () => {
  const dispatch = useAppDispatch();

  // Redux state
  const users = useAppSelector(selectUsers);
  const status = useAppSelector(selectUsersStatus);
  const totalCount = useAppSelector(selectUsersTotal);
  const currentPage = useAppSelector(selectUsersCurrentPage);
  const pageSize = useAppSelector(selectUsersPageSize);
  const searchQuery = useAppSelector(selectUsersSearchQuery);
  const deleteStatus = useAppSelector(selectUserDeleteStatus);

  // Local state
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const debouncedSearch = useDebounce(localSearch, 400);

  // FIXED: دمجنا الـ effects - مش بيعمل double fetch
  useEffect(() => {
    const skip = (currentPage - 1) * pageSize;
    dispatch(fetchUsers({ limit: pageSize, skip, search: debouncedSearch }));
  }, [dispatch, currentPage, pageSize, debouncedSearch]);

  // Sync search to redux لو محتاجينه في مكان تاني
  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  // Handle delete success
  useEffect(() => {
    if (deleteStatus === 'succeeded') {
      toast.success('User deleted successfully!');
      setShowDeleteModal(false);
      setSelectedUser(null);
      dispatch(resetDeleteStatus());
    }
  }, [deleteStatus, dispatch]);

  // Handlers
  const handleViewUser = useCallback((user: User) => {
    setSelectedUser(user);
    setShowDetailModal(true);
  }, []);

  const handleDeleteClick = useCallback((user: User) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (selectedUser) {
      dispatch(deleteUser(selectedUser.id));
    }
  }, [dispatch, selectedUser]);

  // Role badge
  const getRoleBadge = (role: string): React.ReactNode => {
    const roleMap: Record<
      string,
      {
        variant: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'gray';
        label: string;
      }
    > = {
      admin: { variant: 'danger', label: 'Admin' },
      moderator: { variant: 'warning', label: 'Moderator' },
      user: { variant: 'gray', label: 'User' },
    };
    const config = roleMap[role?.toLowerCase()] || roleMap.user;
    return (
      <Badge variant={config.variant} size="sm" dot>
        {config.label}
      </Badge>
    );
  };

  // Info Row helper
  const InfoRow: React.FC<{
    icon: React.ReactNode;
    label: string;
    value: string;
  }> = ({ icon, label, value }) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px 0',
        borderBottom: '1px solid var(--border-light)',
      }}
    >
      <div
        style={{
          width: '34px',
          height: '34px',
          borderRadius: 'var(--border-radius-xs)',
          background: 'var(--bg-tertiary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-tertiary)',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <p
          style={{
            fontSize: '11px',
            color: 'var(--text-tertiary)',
            marginBottom: '2px',
          }}
        >
          {label}
        </p>
        <p
          style={{
            fontSize: '13px',
            fontWeight: 500,
            color: 'var(--text-primary)',
          }}
        >
          {value}
        </p>
      </div>
    </div>
  );

  // Table columns
  const columns: TableColumn<User>[] = [
    {
      key: 'user',
      header: 'User',
      width: '28%',
      render: (user: User) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              overflow: 'hidden',
              flexShrink: 0,
              border: '2px solid var(--border-color)',
            }}
          >
            {user.image ? (
              <img
                src={user.image}
                alt={`${user.firstName} ${user.lastName}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background:
                    'linear-gradient(135deg, var(--primary-400), var(--primary-600))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '13px',
                  fontWeight: 700,
                }}
              >
                {getInitials(user.firstName, user.lastName)}
              </div>
            )}
          </div>
          <div>
            <p
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              {user.firstName} {user.lastName}
            </p>
            <p style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
              @{user.username}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'email',
      header: 'Email',
      render: (user: User) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Mail
            size={13}
            style={{ color: 'var(--text-tertiary)', flexShrink: 0 }}
          />
          <span
            style={{
              fontSize: '13px',
              color: 'var(--text-secondary)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {user.email}
          </span>
        </div>
      ),
    },
    {
      key: 'phone',
      header: 'Phone',
      render: (user: User) => (
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          {user.phone}
        </span>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      render: (user: User) => getRoleBadge(user.role),
    },
    {
      key: 'age',
      header: 'Age',
      sortable: true,
      render: (user: User) => (
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          {user.age} yrs
        </span>
      ),
    },
    {
      key: 'gender',
      header: 'Gender',
      render: (user: User) => (
        <Badge
          variant={user.gender === 'male' ? 'primary' : 'info'}
          size="sm"
        >
          {capitalize(user.gender)}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '100px',
      render: (user: User) => (
        <div style={{ display: 'flex', gap: '4px' }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleViewUser(user);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: 'var(--border-radius-xs)',
              color: 'var(--text-tertiary)',
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
            }}
            title="View"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--primary-50)';
              e.currentTarget.style.color = 'var(--primary-500)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--text-tertiary)';
            }}
          >
            <Eye size={16} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteClick(user);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: 'var(--border-radius-xs)',
              color: 'var(--text-tertiary)',
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
            }}
            title="Delete"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--danger-50)';
              e.currentTarget.style.color = 'var(--danger-500)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--text-tertiary)';
            }}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">
            Manage registered users ({totalCount} total)
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card
        padding="16px 20px"
        animate={false}
        style={{ marginBottom: '20px' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <SearchInput
            value={localSearch}
            onChange={setLocalSearch}
            placeholder="Search users by name or email..."
            width="340px"
          />
          <span style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
            Showing {users.length} of {totalCount} users
          </span>
        </div>
      </Card>

      {/* Table */}
      {status === 'loading' && users.length === 0 ? (
        <TableSkeleton rows={8} cols={7} />
      ) : (
        <>
          <Table<User>
            columns={columns}
            data={users}
            keyExtractor={(u) => u.id}
            onRowClick={handleViewUser}
            emptyMessage="No users found"
          />

          <Pagination
            currentPage={currentPage}
            totalItems={totalCount}
            pageSize={pageSize}
            onPageChange={(page) => dispatch(setCurrentPage(page))}
            onPageSizeChange={(size) => {
              dispatch(setPageSize(size));
              dispatch(setCurrentPage(1));
            }}
          />
        </>
      )}

      {/* User Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedUser(null);
        }}
        title="User Details"
        size="md"
      >
        {selectedUser && (
          <div>
            {/* Profile Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                padding: '20px',
                background:
                  'linear-gradient(135deg, var(--primary-50), var(--bg-secondary))',
                borderRadius: 'var(--border-radius)',
                marginBottom: '24px',
              }}
            >
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '3px solid var(--bg-primary)',
                  boxShadow: 'var(--shadow-md)',
                  flexShrink: 0,
                }}
              >
                {selectedUser.image ? (
                  <img
                    src={selectedUser.image}
                    alt=""
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      background:
                        'linear-gradient(135deg, var(--primary-400), var(--primary-600))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontSize: '22px',
                      fontWeight: 800,
                    }}
                  >
                    {getInitials(selectedUser.firstName, selectedUser.lastName)}
                  </div>
                )}
              </div>
              <div>
                <h3
                  style={{
                    fontSize: '20px',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    marginBottom: '4px',
                  }}
                >
                  {selectedUser.firstName} {selectedUser.lastName}
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    color: 'var(--text-tertiary)',
                    marginBottom: '8px',
                  }}
                >
                  @{selectedUser.username}
                </p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {getRoleBadge(selectedUser.role)}
                  <Badge
                    variant={selectedUser.gender === 'male' ? 'primary' : 'info'}
                    size="sm"
                  >
                    {capitalize(selectedUser.gender)}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Info Rows */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <InfoRow
                icon={<Mail size={16} />}
                label="Email Address"
                value={selectedUser.email}
              />
              <InfoRow
                icon={<Phone size={16} />}
                label="Phone Number"
                value={selectedUser.phone}
              />
              <InfoRow
                icon={<Calendar size={16} />}
                label="Birth Date"
                value={`${formatDate(selectedUser.birthDate)} (Age: ${selectedUser.age})`}
              />
              <InfoRow
                icon={<MapPin size={16} />}
                label="Address"
                value={`${selectedUser.address.address}, ${selectedUser.address.city}, ${selectedUser.address.state} ${selectedUser.address.postalCode}`}
              />
              <InfoRow
                icon={<Building2 size={16} />}
                label="Company"
                value={`${selectedUser.company.name} — ${selectedUser.company.department}`}
              />
              <InfoRow
                icon={<Shield size={16} />}
                label="Role / Title"
                value={selectedUser.company.title}
              />
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedUser(null);
        }}
        title="Delete User"
        size="sm"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => {
                setShowDeleteModal(false);
                setSelectedUser(null);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteConfirm}
              loading={deleteStatus === 'loading'}
              icon={<Trash2 size={16} />}
            >
              Delete User
            </Button>
          </>
        }
      >
        <div style={{ textAlign: 'center', padding: '12px 0' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--danger-50)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
            }}
          >
            <UserX size={28} style={{ color: 'var(--danger-500)' }} />
          </div>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--text-primary)',
              marginBottom: '8px',
            }}
          >
            Are you sure you want to delete{' '}
            <strong>
              {selectedUser?.firstName} {selectedUser?.lastName}
            </strong>
            ?
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
            This action cannot be undone. All user data will be permanently
            removed.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default UsersPage;