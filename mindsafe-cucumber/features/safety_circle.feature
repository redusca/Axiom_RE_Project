Feature: Safety circle and age-differentiated privacy
  As a patient
  I want to manage who is alerted and what they can see
  So that my privacy is respected according to my age

  @FR-41
  Scenario: Adult patient adds a member who must accept the invitation
    Given patient "Andrei" is an adult
    When the patient adds the safety circle member "Elena" with a phone number
    Then an invitation is sent to "Elena"
    And "Elena" is shown as pending
    When "Elena" accepts the invitation
    Then "Elena" is an active member of the safety circle

  @FR-42
  Scenario: Empty safety circle shows a persistent warning
    Given patient "Andrei" has no members in the safety circle
    When the patient opens the home screen
    Then a persistent warning is displayed
    And the warning states that only emergency services and the psychologist will be alerted

  @FR-44
  Scenario Outline: Privacy rules depend on the patient's age
    Given patient "<patient>" is <age> years old
    When a critical safety risk is recorded for the patient
    Then the legal guardians <guardians>
    And <sharing>

    Examples:
      | patient | age | guardians                    | sharing                                                                  |
      | Ioana   | 16  | are notified automatically   | the guardians are informed of the general condition and the critical risks |
      | Andrei  | 25  | are not notified             | only the information authorized by the patient is shared                  |
