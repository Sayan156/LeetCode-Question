# Write your MySQL query statement below
select d1.name as Department , e1.name as Employee , s.max_sal as Salary
from
(select d.id as dep , Max(salary) as max_sal
from Employee e
left join Department d
on e.departmentId = d.id
group by d.id) as s
join Department d1
on s.dep = d1.id
join Employee e1
on e1.departmentId = s.dep
and e1.salary = s.max_sal