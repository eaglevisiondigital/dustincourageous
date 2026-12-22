-- Product drafts only. Subscription fulfillment must use recurring checkout.
insert into public.products(product_key,sku,name,description,product_type,status,base_price_cents,track_inventory,metadata)
values ('adventure_club_premium','CLUB-CHILD','Adventure Club | 1 kid','Open Family Hub to follow your child’s progress. Monthly membership from Dustin Courageous LLC.','digital','draft',995,false,'{"interval":"month","plan_key":"premium","kids":1}'::jsonb),
('adventure_club_family_3','CLUB-FAMILY','Adventure Club | Up to 3 kids','Family Hub included. Monthly membership from Dustin Courageous LLC.','digital','draft',1999,false,'{"interval":"month","plan_key":"family_3","kids":3,"church_band":"first"}'::jsonb),
('adventure_club_family_7','CLUB-FAMILY-7','Adventure Club | Up to 7 kids','Family Hub included. Monthly membership from Dustin Courageous LLC.','digital','draft',2999,false,'{"interval":"month","plan_key":"family_7","kids":7,"church_band":"repeat"}'::jsonb),
('adventure_club_church','CLUB-MINISTRY','Adventure Club | Church','Families use Family Hub on their own accounts. Kids’ access costs extra. Monthly membership from Dustin Courageous LLC.','digital','draft',4999,false,'{"interval":"month","plan_key":"church","kids":0}'::jsonb)
on conflict do nothing returning sku,status,base_price_cents;
