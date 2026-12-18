code with harry :- https://www.youtube.com/watch?v=yE6tIle64tU&t=3934s
STEP 1:- BASIC

1. Create Database
CREATE DATABASE firstsql;

CREATE DATABASE IF NOT EXISTS firstsql;

2.Use Existing Database
USE firstsql;

3. Create TABLE
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY, -- these are constraints
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    gender ENUM('Male', 'Female', 'Other'),
    date_of_birth DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

4. if we want to see data  
SELECT * FROM users; -- (*) means all 
SELECT email, gender from users; -- see only the email and gender of users

5. Delete the complete data base (drop)
DROP DATABASE firstsql;

6. Rename table;
RENAME TABLE users TO programmers;

7. ADD new COLUMN to TABLE
ALTER TABLE users add COLUMN is_active boolean DEFAULT true;

8. delete any COLUMN
ALTER TABLE users DROP COLUMN is_active;

9. modify a COLUMN name 
ALTER TABLE users MODIFY COLUMN name VARCHAR(150);

10. change the order of columns
ALTER TABLE users MODIFY COLUMN email VARCHAR(100) AFTER id; -- pahele wale ka
-- agar kisi column of first me rahkna hai 
ALTER TABLE users MODIFY COLUMN date_of_birth DATETIME first;


STEP 2:- CRUD operations

1. Create

first make defalut(use) then check table do eliminate errors
USE firstsql;
SELECT * FROM users;
Now :-
without specifying the name of COLUMN
INSERT INTO users VALUES 
('1995-05-14', 1, 'alice@example.com', 'Alice', 'Male',  DEFAULT);

best :- with specifying the name of COLUMN 
INSERT INTO users
(name, email, gender, date_of_birth)
VALUES
('Bob', 'bob@example.com', 'Male', '1990-11-23')

for multiples :-
INSERT INTO users
(name, email, gender, date_of_birth)
VALUES
('Bob1', 'bob1@example.com', 'Male', '1990-11-23'),
('Bob2', 'bob2@example.com', 'Male', '1990-11-23'),
('Bob3', 'bob3@example.com', 'Male', '1990-11-23');

2:- Read 
-- if we want to see name and gender
select gender, name from users;

-- if we want to see only female
select * from users where gender='female';
select * from users where gender<>'female'; -- not equal to male
select * from users where gender in ('female');

-- if we want to see less than 
select * from users where salary<'60000'; -- we can also use <, >, <=, >= 

-- use between 
select * from users where salary between '60000' and '70000';

-- multiple oberations (females whoes salary is greater than  70000)
select * from users where gender='female' and salary>'70000';

-- females whoes salary is greater than  70000 in  descending order 
select * from users where gender='female' or salary>'70000' order by date_of_birth desc; --asc for ascending
select * from users where gender='female' or salary>'70000' order by date_of_birth desc limit 5; -- top five


3:- UPDATE (prefer to use where)
Update users Set salary = 45000 where id=1;
select name from users where id=1; -- to view a name whoose salary update to 45000 where id-1

-- now multiple operations 
update users set salary = 55000, email = 'raj@gmail.com' where id=3;


-- increase salary of useres whose salary is less than 60000
select id, name, salary from users where salary<60000;  -- first check the users
update users set salary = salary +10000 where salary < 60000;
select id, name, salary from users where salary > 60000; -- now verify it works 


3:- Delete 
Delete from users where id=1;
=> always use where
=> always Select  to view all data what you want to delete

-- for delete table 
DROP Table users;


step 2:- Functions in  SQL;

-- count all users in table
SELECT COUNT(*) FROM users;

-- count no. of male
SELECT COUNT(*) FROM users WHERE GENDER = 'MALE';

-- to check the min salary amoong all
Select min(salary) from users;
Select min(salary) as min_salary from users; -- name the column

-- as is use fro naming the column if not the by conventional functionName()

-- to check max salary
Select min(salary) as min_salary, max(salary) as max_salary from users;

-- sum
select sum(salary) as total_salary from users;

--average
select avg(salary) as total_salary from users;

-- we also use these function to find a only a group of person
select gender, AVG(salary) from users Group BY gender;

-- check the length of a value from column 
select name, length(name) as name_length from users;

-- if we want to get data in upper or lower
select id, upper(name) as upper, length(name) as name_length from users;

-- use concat 
select id, upper(name) as upper, concat(lower(name), '5677') as username from users; -- it add new column where name+string 

-- if we want to know the birth of users
select name, month(date_of_birth) as month from users;

-- some math functions
SELECT salary,
ROUND(salary) AS rounded,
FLOOR(salary) AS floored,
CEIL(salary) AS ceiled
FROM users;

--  MOD() :- Find even or odd user IDs:
SELECT id, MOD(id, 2) AS remainder FROM users;

--  conditional functions
select name, gender, if(gender='female', 'yes', 'no') as is_female from users;

Step 4:- AutoCommit and tranctions
in sql commit is 1 by default

Set autocommit = 0; -- use where we have risk to make mistake or lost data

select * from users; -- check once for safer side
delete from users where id = 6;

Rollback-- we use  Rollback to go the last commit bcz we need not delete id=5;

delete from users where id = 6; -- write correct querie
select * from users; -- check again once for safer side

commit; -- to finalize the change 

Step 5:- PRIMARY Key
it is unique in table, only one coumn is allowes to be as primary KEY
a primary key be drop but is more resctricer than a unique KEY

Step 6:- Foreign KEY
Drop table if exists addresses;
create table addresses(
id int auto_increment primary key,
user_id int,
street varchar(100),
city varchar(100),
state varchar(100),
pincode varchar(10),
constraint fk_user foreign key(user_id) REFERENCES users(id) on Delete CASCADE -- on Delete CASCADE is used if any row of users is delete so the same row of same id will delete from the addresses
);

-- to view data 
select * from users;
select * from addresses;


Step 7:- Join

-- join/  :- return only matching
select users.id, user_id, users.name, addresses.city
from users
Join addresses on users.id = addresses.user_id; -- it return only matching 

-- Inner join :- if data mismatch
select users.id, user_id, users.name, addresses.city
from users
Inner Join addresses on users.id = addresses.user_id; -- it return only matching 

-- left join :- include mismatch (in this first left table was priority so its include the data from left)
select users.id, user_id, users.name, addresses.city
from users
left Join addresses on users.id = addresses.user_id; -- it return null if value is not match 

-- right is vice-versa of left join in right join if data of right not found it return null


Step 8:- UNION
select name from users
UNION 
Select name from admin_users; -- it return the name in users table and in admin_userstable

-- for duplicated data use UNION ALL


Step 9:- Self JOIN

select  * from users;
alter table users
add column referred_by_id int; -- create a new column under users table 

update users set referred_by_id= 1 where id in(2, 3, 4, 5 ,8, 9, 10); -- user 1 referred users 2 and 3
update users set referred_by_id= 2 where id=4; -- user 2 referred user 4
select  * from users;

now apply self join:-
select 
a.id ,
a.name as user_name,
b.name as referred_by_name
from users a
Inner Join users b on a.referred_by_id = b.id


Step 10:- view -- (views can be use as normal table any change is perform in orginal user table then it automaticaly update in view table )
-- view is snapshot of complex quires
create view rich_users as 
select * from views where salary > 70000;

-- want to drop view
drop view rich_users;
