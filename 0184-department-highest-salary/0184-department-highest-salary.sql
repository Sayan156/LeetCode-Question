# Write your MySQL query statement below
select d.name as Department , e.name as Employee , e.salary
from Employee as e
join Department as d
on e.departmentId = d.id
left join (
    select DISTINCT e.departmentId as id,Max(salary)  Over( Partition by (e.departmentId)) as Salary
    from Employee as e
) as s   
on e.departmentId = s.id
where e.salary = s.salary 