CREATE FUNCTION getNthHighestSalary(N INT) RETURNS INT
BEGIN
  RETURN (
     select distinct e.salary 
     from Employee as e
     join 
     (
        select id , Dense_rank() over (order by salary desc) as rnk
        from Employee
     ) as s
     on e.id = s.id
     where s.rnk = N

  );
END