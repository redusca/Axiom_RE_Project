Feature: Support after a breathing exercise
  As a patient
  I want to be guided to help if a breathing exercise does not make me feel better
  So that I do not stay alone with a worsening state

  @FR-26
  Scenario Outline: Patient who feels worse is prompted to ask for help
    Given the patient completed a breathing exercise
    When the patient rates the result as "<rating>"
    Then the app <prompt>

    Examples:
      | rating | prompt                                                              |
      | Worse  | suggests using the Red Button or contacting the psychologist        |
      | Better | does not show any emergency suggestion                              |
