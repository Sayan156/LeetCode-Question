# Write your MySQL query statement below
select e.employee_id
from Employees as e 
Join (
   select employee_id as id 
   from Employees
   where salary < 30000 
) as s
on e.employee_id = s.id
where 
e.manager_id not in (
    select employee_id 
    from Employees
)
order by e.employee_id asc