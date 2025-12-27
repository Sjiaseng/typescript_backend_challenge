# Express JS with CRUD Solution (Resource Management)

To simulate the problems in the given question a resource model is used in the database schema. It Includes:

- resource_id - unique ID for each resource (Int, Primary Key)
- resource_name - name for each resource (String)
- resource_description - description for each resource (String)
- created_at - timestamp of the resource creation (DateTime)

<br>

Clarification of API Routes:
- Create [Post] - http://localhost/resource [Receive Req Body of JSON - resource_name & resource_description]
- Get All [Get] - http://localhost/resource [Acquired all records in JSON format]
- Get By Id [Get] - http://localhost/resource/{:id} [Acquired the specified resource ID information only]
- Update [Put] - http://localhost/resource/{:id} [Receive Req Body of JSON - resource_name & resource_description]
- Delete [Delete] - http://localhost/resource/{:id} [Delete Selected Record Based on ID]

<br>

1. Do refer the .env.example and create your own .env file with connection to database. (I'm using postgreSQL)

<br>

2. Execution of Code: (Ensure Node is Installed with TypeScript)

<br>

```
cd problem5_solution
```

```
npm install
```

``` 
npm run dev
```

<br>

3. Since only Backend API is constructued, do use the Postman or any Relevant tools to test out the API.
`99test.postman_collection.json` is provided with all 5 API methods Constructed - For Postman Import.