Feature: Red Button and accidental-press confirmation
  As a patient in a mental health crisis
  I want a Red Button on every screen with a very short confirmation
  So that I can ask for help immediately without false alarms blocking real help

  Background:
    Given patient "Andrei" is logged in on the mobile app

  @FR-02
  Scenario Outline: Red Button is visible on every patient screen
    Given the patient is on the "<screen>" screen
    Then the Red Button is visible
    And the Red Button can be reached in at most 1 tap

    Examples:
      | screen        |
      | Home          |
      | Breathing     |
      | Diary         |
      | Task list     |
      | Safety circle |

  @FR-03
  Scenario Outline: Confirmation step with a timeout protects against accidental presses
    When the patient presses the Red Button
    And the patient <response>
    Then an emergency alert is <result>

    Examples:
      | response                          | result        |
      | confirms within 5 seconds         | triggered     |
      | does not respond for 5 seconds    | triggered     |
      | selects "Cancel" on the prompt    | not triggered |
