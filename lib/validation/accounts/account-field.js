import { MutationField } from '@/lib/validation/mutation-field';

const AccountField = {
  ID: MutationField.ID,
  EMAIL: 'email',
  PASSWORD: 'password',
  IS_ACTIVE: 'isActive',
  IS_ACTIVE_ON_LOAD: 'isActiveOnLoad',
};

export { AccountField };
