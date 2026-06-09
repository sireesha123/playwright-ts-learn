# UI FEATURE FILE — Playwright docs site
#
# Gherkin syntax uses plain English to describe behaviour.
# Format:  Given (context)  When (action)  Then (expected outcome)
#
# Background = steps that run before EVERY scenario in this file.
# Think of it as a shared "setup" block.

@ui
Feature: Playwright documentation website

  Background:
    Given I am on the Playwright home page

  # -------------------------------------------------------------------
  # Scenario 1: basic page title check
  # -------------------------------------------------------------------
  Scenario: Page title is correct
    Then the page title should contain "Playwright"

  # -------------------------------------------------------------------
  # Scenario 2: element visibility
  # -------------------------------------------------------------------
  Scenario: Get started link is visible on the home page
    Then I should see a "Get started" link

  # -------------------------------------------------------------------
  # Scenario 3: click and navigation
  # -------------------------------------------------------------------
  Scenario: Clicking Get started navigates to the installation page
    When I click the "Get started" link
    Then the URL should contain "intro"

  # -------------------------------------------------------------------
  # Scenario 4: user interaction — search
  # -------------------------------------------------------------------
  Scenario: Searching for a topic returns relevant results
    When I open the search bar
    And I type "locator" in the search box
    Then I should see a result containing "locator"
