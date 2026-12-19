# Write your MySQL query statement below
select  max(e.salary) as SecondHighestSalary
from Employee as e
join
(
  select id , Dense_rank() over(order by salary desc) as rnk
  from Employee
) as s
on e.id = s.id
where s.rnk = 2  