<!-- Pattern Name -->
Safe API request wrapper pattern

<!-- Description -->
This pattern provides a standard way to make HTTP requests safely. It reduces repeated code, makes error handling easier and improves application stability.

<!-- Context Outline -->
Used when appplication depends on external APIs and network may fail. This pattern is used when an application works with external API. The system depends on internet connection. Netwirk can be slow or unstable also many requests are sent to server. Developers need clea and organized code.

<!-- Problem Statement -->
Different API calls are written in different ways, which causes bugs and repeated code. Each requests has its own error handling. Some requests have timeout some don't. result format is not same. This creates bugs and hard maintenance.

<!-- Solution -->
Create one function that handles all API requests in a standard way. Function handles errors, checks response status, stops request if timeout and retuns result in one format.

<!-- Design -->
The pattern uses a wrapper structure around the fetch function. The real request is inside this wrapper. Error handling is centralized and user code becomes simpler. Developers do not work with fetch directly but use the safeApiRequest function.

<!-- Implementation -->
A developer creates a function called safeApiRequest. This function uses fetch, AbortController and try catch. It returns an object that contains success and data or error. After that all API requests in the project use this function instead of fetch.

<!-- Examples -->
The code example in pattern_example.js shows how the request is made and how the result is returned. It demonstrates how the pattern works in real situation. 

<!-- Consequences -->
This pattern makes code cleaner and easier to maintain. It reduces repeated logic and improves stability. However it adds one more abstraction layer and gives less direct control over fetch.
