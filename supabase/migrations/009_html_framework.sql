-- Add 'html' as a valid framework value
alter table public.projects
  drop constraint if exists projects_framework_check;

alter table public.projects
  add constraint projects_framework_check
  check (framework in ('flutter', 'react_native', 'cordova', 'ionic', 'capacitor', 'html'));

-- Add comment
comment on column public.projects.framework is 'flutter | react_native | cordova | ionic | capacitor | html';
