Feature: Smartwatch crisis detection and GPS location
  As a psychologist
  I want the watch to detect a panic crisis and send the location even if the phone is off
  So that a patient who hides during a crisis can still be found

  Background:
    Given patient "Andrei" wears a paired smartwatch

  @FR-01
  Scenario Outline: Panic pattern is detected only when there is no physical exercise
    Given the heart rate is above 130 bpm for 3 minutes
    And the skin conductivity is above the personal threshold
    And the accelerometer reports "<activity>"
    When the system evaluates the biometric data
    Then <outcome>

    Examples:
      | activity             | outcome                                              |
      | no physical exercise | a panic pattern is detected and the watch asks for confirmation |
      | running              | no panic pattern is detected                         |

  @FR-04
  Scenario Outline: Location and biometric data are sent with the phone powered off
    Given the patient's mobile phone is powered off
    And the paired smartwatch has "<connectivity>"
    When an emergency alert is triggered
    Then the alert includes the exact GPS location and the biometric data from the smartwatch

    Examples:
      | connectivity      |
      | LTE connectivity  |
      | eSIM connectivity |
