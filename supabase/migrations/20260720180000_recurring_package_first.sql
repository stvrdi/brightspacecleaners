-- Lead packages & pricing with Recurring Cleaning
update public.packages set sort_order = 1 where slug = 'recurring-cleaning';
update public.packages set sort_order = 2 where slug = 'basic-clean';
update public.packages set sort_order = 3 where slug = 'deep-clean';
update public.packages set sort_order = 4 where slug = 'move-in-out';
update public.packages set sort_order = 5 where slug = 'custom-cleaning';
