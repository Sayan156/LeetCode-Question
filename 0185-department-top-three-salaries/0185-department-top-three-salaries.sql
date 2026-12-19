# Write your MySQL query statement below
select d.name as Department, e.name as Employee , e.salary  as salary
from Employee as e
join 
(select e.id ,DENSE_RANK() over(
    partition by (e.departmentId)
    order by e.salary desc
) as rnk
from Employee as e
join Department as d
on e.departmentId = d.id) as s
on e.id = s.id
join Department as d
on e.departmentId = d.id
where s.rnk < 4
