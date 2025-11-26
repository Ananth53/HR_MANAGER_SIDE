export const ROLES = ['Admin', 'Member', 'Guest'];

export const PERMISSIONS_TABS = ['Members', 'Roles', 'Groups', 'Suggested invites'];

export const ROLES_DATA = [
  {
    id: 1,
    role: 'Admin',
    description:
      'Full access to all pipes. Can edit company settings. Can add or remove other people.',
    users: 1
  },
  {
    id: 2,
    role: 'Member',
    description: 'Can view and access only public pipes. Can create new pipes.',
    users: 0
  },
  {
    id: 3,
    role: 'Guest',
    description:
      'Can only view and create cards on allowed forms. Cannot view or edit any cards. Can become a member by creating a pipe or being added to one.',
    users: 0
  }
];

