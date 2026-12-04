const isPullRequestTitle = process.env.COMMITLINT_PR_TITLE === 'true';

const RuleLevel = { DISABLED: 0, ERROR: 2 };
const MAX_HEADER_LENGTH = 100;
const TASK_CODE_AT_END = /\ss[0-4]-\d+$/u;
const GITHUB_SQUASH_SUFFIX = / \(#\d+\)$/u;
const TASK_CODE_MESSAGE =
  'the header must end with a task code such as s1-12, or s0-0 when there is no task';
const TYPES = ['feat', 'fix', 'chore', 'docs', 'refactor', 'ci'];
const SCOPES = ['admin', 'ci', 'core', 'db', 'docs', 'forms', 'site'];

const config = {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        'header-task-code': ({ header }) => [
          TASK_CODE_AT_END.test(
            isPullRequestTitle
              ? (header ?? '')
              : (header ?? '').replace(GITHUB_SQUASH_SUFFIX, '')
          ),
          TASK_CODE_MESSAGE,
        ],
      },
    },
  ],
  rules: {
    'type-enum': [RuleLevel.ERROR, 'always', TYPES],
    'scope-enum': [RuleLevel.ERROR, 'always', SCOPES],
    'scope-case': [RuleLevel.ERROR, 'always', 'lower-case'],
    'header-task-code': [RuleLevel.ERROR, 'always'],
    'header-max-length': isPullRequestTitle
      ? [RuleLevel.DISABLED]
      : [RuleLevel.ERROR, 'always', MAX_HEADER_LENGTH],
    'body-leading-blank': [RuleLevel.ERROR, 'always'],
    'footer-leading-blank': [RuleLevel.ERROR, 'always'],
  },
};

export default config;
