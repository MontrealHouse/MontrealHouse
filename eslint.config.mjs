import nextVitals from 'eslint-config-next/core-web-vitals';
import perfectionist from 'eslint-plugin-perfectionist';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import { defineConfig, globalIgnores } from 'eslint/config';

const MAX_FUNCTION_PARAMS = 3;
const IGNORED_NUMBERS = [-1, 0, 1, 2];
const MAX_COGNITIVE_COMPLEXITY = 15;
const FRAMEWORK_EXPORT_FILES = [
  'app/**',
  'proxy.js',
  'instrumentation.js',
  '*.config.mjs',
  'lib/i18n/request.js',
];
const BARREL_RESTRICTIONS = [
  {
    selector: 'ExportAllDeclaration',
    message: 'No export *: import from the file that defines the thing (B39).',
  },
  {
    selector: 'ExportNamedDeclaration[source]',
    message: 'No re-export: import from the file that defines the thing (B39).',
  },
];
const RICH_TEXT_EDITOR_FILES = ['components/admin/ui/rich-text-editor/**'];
const FORM_LAYER_FILES = ['components/ui/form/**', 'lib/server/**'];
const MAIL_TRANSPORT_FILES = ['lib/mail/**'];
const CLOUDINARY_SERVER_ADAPTER_FILES = [
  'lib/cloudinary/sign-upload.js',
  'lib/cloudinary/private-file.js',
  'lib/cloudinary/library-search.js',
  'lib/cloudinary/delete-library-file.js',
  'lib/cloudinary/upload-image.js',
];
const CLOUDINARY_ADAPTER_FILES = ['lib/cloudinary/**'];
const MEDIA_LAYER_FILES = [
  'lib/media/**',
  'components/ui/media-image/**',
  'components/admin/ui/media/**',
  'app/admin/api/**',
  'scripts/import-old-news.js',
  'scripts/verify-old-news.js',
];
const VISITOR_FILE_MODULES = [
  'lib/public-forms/submission-file.js',
  'lib/outbox/deliver-by-mail.js',
  'lib/outbox/proxy-payload.js',
  'lib/outbox/send-submission.js',
];
const CRM_ADAPTER_USERS = ['lib/crm/**', 'lib/outbox/deliver-to-crm.js'];
const ICON_REGISTRY_FILES = ['components/ui/admin-icon/admin-icon.jsx'];
const LibraryPattern = {
  TIPTAP: {
    group: ['@tiptap/*'],
    message:
      'TipTap is used only inside components/admin/ui/rich-text-editor/ (decision B2, A8).',
  },
  CONFORM: {
    group: ['@conform-to/*'],
    message:
      'Conform is used only inside components/ui/form/ and lib/server/: take formProps and field helpers from the form layer (A3).',
  },
  NODEMAILER: {
    group: ['nodemailer'],
    message:
      'Nodemailer is used only inside lib/mail/: send through its transport (A8).',
  },
  CLOUDINARY_SDK: {
    regex: '^cloudinary(?:/|$)',
    message:
      'The cloudinary SDK is used only by lib/cloudinary/sign-upload.js, lib/cloudinary/private-file.js, lib/cloudinary/library-search.js, lib/cloudinary/delete-library-file.js and lib/cloudinary/upload-image.js (A8).',
  },
  CLOUDINARY_ADAPTER: {
    regex: '/cloudinary/(?!private-file(?:\\.js)?$)',
    message:
      'lib/cloudinary/ is imported only by the media layer: render MediaImage or call lib/media/ (A3).',
  },
  PRIVATE_FILE: {
    regex: '/cloudinary/private-file(?:\\.js)?$',
    message:
      'Visitor files reach Cloudinary only through lib/public-forms/submission-file.js and the outbox delivery modules (A8).',
  },
  MEDIA_CONFIG: {
    regex: '/media-image/media-config-provider(?:\\.jsx)?$',
    importNames: ['useMediaConfig'],
    message:
      'useMediaConfig is read only inside the media layer: render MediaImage instead (A3).',
  },
  CRM_ADAPTER: {
    regex: '/crm/',
    message:
      'lib/crm/ is imported only by the outbox delivery: send a lead through lib/outbox/ (decision F1, A3).',
  },
  LUCIDE: {
    regex: '^lucide-react(?:/|$)',
    message:
      'The lucide-react package is used only by components/ui/admin-icon/admin-icon.jsx: render AdminIcon with an AdminIconName (decision J1, A8).',
  },
};
const LIBRARY_ZONES = [
  {
    name: 'rich-text-editor',
    files: RICH_TEXT_EDITOR_FILES,
    libraries: [LibraryPattern.TIPTAP],
  },
  {
    name: 'form-layer',
    files: FORM_LAYER_FILES,
    libraries: [LibraryPattern.CONFORM],
  },
  {
    name: 'mail-transport',
    files: MAIL_TRANSPORT_FILES,
    libraries: [LibraryPattern.NODEMAILER],
  },
  {
    name: 'cloudinary-server-adapters',
    files: CLOUDINARY_SERVER_ADAPTER_FILES,
    libraries: [
      LibraryPattern.CLOUDINARY_SDK,
      LibraryPattern.CLOUDINARY_ADAPTER,
    ],
  },
  {
    name: 'cloudinary-adapter',
    files: CLOUDINARY_ADAPTER_FILES,
    ignores: CLOUDINARY_SERVER_ADAPTER_FILES,
    libraries: [LibraryPattern.CLOUDINARY_ADAPTER],
  },
  {
    name: 'media-layer',
    files: MEDIA_LAYER_FILES,
    libraries: [LibraryPattern.CLOUDINARY_ADAPTER, LibraryPattern.MEDIA_CONFIG],
  },
  {
    name: 'visitor-files',
    files: VISITOR_FILE_MODULES,
    libraries: [LibraryPattern.PRIVATE_FILE],
  },
  {
    name: 'crm-adapter',
    files: CRM_ADAPTER_USERS,
    libraries: [LibraryPattern.CRM_ADAPTER],
  },
  {
    name: 'icon-registry',
    files: ICON_REGISTRY_FILES,
    libraries: [LibraryPattern.LUCIDE],
  },
];
const LIBRARY_PATTERNS = Object.values(LibraryPattern);
const EXPORT_SHAPE_RESTRICTIONS = [
  {
    selector: 'ImportNamespaceSpecifier',
    message: 'No namespace import: import the names you use (B39).',
  },
  {
    selector: 'ExportNamedDeclaration[declaration]',
    message: 'Export at the bottom of the file: export { Name }; (B28).',
  },
  {
    selector: 'ExportDefaultDeclaration',
    message: 'No default export outside route and config files (B28, B37).',
  },
];

const toRestrictedImports = patterns => ({
  'no-restricted-imports': ['error', { patterns }],
});

const toLibraryZoneBlocks = zones => [
  {
    name: 'quality/a3-a8-libraries-outside-their-zones',
    ignores: zones.flatMap(zone => zone.files),
    rules: toRestrictedImports(LIBRARY_PATTERNS),
  },
  ...zones.map(zone => ({
    name: `quality/a3-a8-other-libraries-inside-${zone.name}`,
    files: zone.files,
    ignores: zone.ignores ?? [],
    rules: toRestrictedImports(
      LIBRARY_PATTERNS.filter(pattern => !zone.libraries.includes(pattern))
    ),
  })),
];

const eslintConfig = defineConfig([
  ...nextVitals,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'prisma/generated/**',
    '.dev-notes/**',
    '.claude/**',
  ]),
  {
    rules: {
      'no-console': 'error',
    },
  },
  {
    files: ['lib/logging/logger.js', 'scripts/**/*.{js,mjs}', '*.config.mjs'],
    rules: {
      'no-console': 'off',
    },
  },
  {
    name: 'quality/b27-braces',
    rules: {
      curly: ['error', 'all'],
    },
  },
  {
    name: 'quality/b31-magic-values',
    rules: {
      'no-magic-numbers': [
        'error',
        { ignore: IGNORED_NUMBERS, detectObjects: false },
      ],
    },
  },
  {
    name: 'quality/b34-todo-comments',
    rules: {
      'no-warning-comments': [
        'error',
        { terms: ['todo', 'fixme', 'xxx'], location: 'anywhere' },
      ],
    },
  },
  {
    name: 'quality/b34-unused-code',
    rules: {
      'no-unused-vars': [
        'error',
        { args: 'after-used', caughtErrors: 'all', ignoreRestSiblings: true },
      ],
    },
  },
  {
    name: 'quality/a1-modern-syntax',
    rules: {
      eqeqeq: ['error', 'always'],
      'no-var': 'error',
      'prefer-const': 'error',
    },
  },
  {
    name: 'quality/a16-short-functions',
    rules: {
      'max-params': ['error', MAX_FUNCTION_PARAMS],
    },
  },
  {
    name: 'quality/b1-no-runtime-errors',
    rules: {
      'no-undef': 'error',
    },
  },
  {
    name: 'quality/b28-import-order',
    plugins: { perfectionist },
    rules: {
      'perfectionist/sort-imports': [
        'error',
        {
          groups: [
            'side-effect',
            'value-builtin',
            'value-external',
            'value-internal',
            ['value-parent', 'value-sibling', 'value-index'],
            'style',
            'side-effect-style',
            'unknown',
          ],
        },
      ],
      'perfectionist/sort-named-imports': 'error',
    },
  },
  {
    name: 'quality/b39-no-barrels',
    rules: {
      'no-restricted-syntax': ['error', ...BARREL_RESTRICTIONS],
    },
  },
  ...toLibraryZoneBlocks(LIBRARY_ZONES),
  {
    name: 'quality/analytics-vendors-outside-their-zone',
    ignores: ['lib/analytics/**'],
    rules: {
      'no-restricted-globals': [
        'error',
        {
          globals: ['gtag', 'fbq'].map(name => ({
            name,
            message: 'Use track() from lib/analytics/track.js.',
          })),
          checkGlobalObject: true,
        },
      ],
    },
  },
  {
    name: 'quality/b28-exports-at-the-bottom',
    ignores: FRAMEWORK_EXPORT_FILES,
    rules: {
      'no-restricted-syntax': [
        'error',
        ...BARREL_RESTRICTIONS,
        ...EXPORT_SHAPE_RESTRICTIONS,
      ],
    },
  },
  {
    name: 'quality/a11-a16-function-shape',
    plugins: { sonarjs },
    rules: {
      'sonarjs/cognitive-complexity': ['error', MAX_COGNITIVE_COMPLEXITY],
      'sonarjs/no-identical-functions': 'error',
    },
  },
  {
    name: 'quality/b24-file-names',
    plugins: { unicorn },
    rules: {
      'unicorn/filename-case': ['error', { case: 'kebabCase' }],
    },
  },
]);

export default eslintConfig;
