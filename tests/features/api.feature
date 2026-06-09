# API FEATURE FILE — JSONPlaceholder REST API
#
# API scenarios don't open a browser — they send HTTP requests and
# assert the response. The same Given/When/Then structure applies.
#
# {string} and {int} in step names are Cucumber "expressions" —
# placeholders that capture the value written in the scenario.

@api
Feature: JSONPlaceholder REST API

  # -------------------------------------------------------------------
  # Scenario 1: GET a single resource
  # -------------------------------------------------------------------
  Scenario: Get a single post by ID
    When I GET "/posts/1"
    Then the status should be 200
    And the response id should be 1
    And the title field should be a string

  # -------------------------------------------------------------------
  # Scenario 2: GET a collection
  # -------------------------------------------------------------------
  Scenario: Get all posts returns a full list
    When I GET "/posts"
    Then the status should be 200
    And the response should contain 100 items

  # -------------------------------------------------------------------
  # Scenario 3: GET with a query parameter (filtering)
  # -------------------------------------------------------------------
  Scenario: Filter posts by user ID
    When I GET "/posts" with param "userId" set to "1"
    Then the status should be 200
    And every item should have userId 1

  # -------------------------------------------------------------------
  # Scenario 4: POST to create a resource
  # -------------------------------------------------------------------
  Scenario: Create a new post
    When I POST to "/posts" with title "Learning BDD with Playwright" by user 1
    Then the status should be 201
    And the response title should be "Learning BDD with Playwright"

  # -------------------------------------------------------------------
  # Scenario 5: GET a nested resource
  # -------------------------------------------------------------------
  Scenario: Get all comments for a post
    When I GET "/posts/1/comments"
    Then the status should be 200
    And every comment should belong to post 1
    And every comment should have a valid email
