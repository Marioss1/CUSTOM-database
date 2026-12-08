# custom DATABASE

## primary commands

- INSERT
- UPDATE
- SELECT
- DELETE

## clause commands

- WHERE must be json
- HAS must be string | number | array | object

## EXAMPLES

INSERT {"columnOne": valueOne, "columnTwo": valueTwo} INTO user1, user2

## you can insert as many columns as you want as well as tables in the same command

## you can delete as many rows as you want from multiple tables

DELETE a,b FROM tableOne, tableTwo

DELETE \* FROM tableOne, tableTwo, tableThree HAS string

## will delete all the columns that have a string as a value

DELETE a,b,c FROM tableOne, tableTwo, tableThree HAS string

## if any of columns is a string is going to be deleted

DELETE c FROM tableOne WHERE {"c": 1}

DELETE \* FROM tableOne, tableTwo, tableThree

## will delete everything from tableOne, tableTwo, tableThree

SELECT \* FROM tableOne WHERE {"\_id": "1"}

## will select the whole row that has the id=1 if exists

SELECT a FROM tableOne WHERE {"\_id": "1"}

UPDATE {"c": 3} IN tableOne

## will update the column c if there is no 'c' column it will be added

UPDATE {"c": 3} IN tableOne, tableTwo

## error. you cannot update 2 tables at once