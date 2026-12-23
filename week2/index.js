//task1
$match
{ "education": "Master" }

$group
{
  "_id": "$maritalstatus",
  "avgAge": { "$avg": "$age" },
  "minAge": { "$min": "$age" },
  "maxAge": { "$max": "$age" },
  "avgSalary": { "$avg": "$salary" },
  "minSalary": { "$min": "$salary" },
  "maxSalary": { "$max": "$salary" }
}

//task2
$match
{ "gender": "Female" }

$group
{
  "_id": "$age",
  "avgSalary": { "$avg": "$salary" },
  "minSalary": { "$min": "$salary" },
  "maxSalary": { "$max": "$salary" }
}

//task 3
$match
{ "gender": "Male" }

$group
{
  "_id": "$age",
  "avgSalary": { "$avg": "$salary" },
  "minSalary": { "$min": "$salary" },
  "maxSalary": { "$max": "$salary" }
}

// task 4
$group
{
  "_id": {
    "gender": "$gender",
    "maritalstatus": "$maritalstatus"
  },
  "totalCount": { "$sum": 1 }
}
