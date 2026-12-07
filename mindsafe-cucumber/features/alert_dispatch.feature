Feature: Emergency alert order, delivery log and retry
  As a psychologist
  I want emergency alerts to follow the agreed order and never be silently lost
  So that every recipient is notified reliably

  @FR-05
  Scenario: Alerts are dispatched in the agreed order
    Given patient "Andrei" has a safety circle with 2 members
    And patient "Andrei" is linked to psychologist "Dr. Chiorean"
    When an emergency alert is triggered for "Andrei"
    Then the alert is sent to the following channels in order:
      | order | channel                                       |
      | 1     | Psychologist Dr. Chiorean                     |
      | 2     | Safety circle members                         |
      | 3     | TelVerde Antisuicid (Green Line) 0800 801 200 |
      | 4     | 112                                           |

  @FR-06
  Scenario Outline: Delivery status is logged and a failed channel is retried
    Given the "<channel>" channel fails on the first attempt
    When an emergency alert is triggered
    Then the delivery status of every channel is logged with a timestamp
    And the system retries the "<channel>" channel up to 3 times
    And all the other channels are still notified

    Examples:
      | channel       |
      | Psychologist  |
      | Safety circle |
      | TelVerde      |
      | 112           |
