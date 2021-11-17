## Contributor Prerequisites
To contribute to this workflow you must have [registered a GitHub account](https://github.com/signup). This allows you to comment on issues and allows others to `@` your username to request feedback on your contributions. You can request access to this repo by emailing the repo admin (jethro.schopppenhorst@gmail.com) your GitHub username or posting it in the group discord. This page explains the general workflow for requesting and completing tasks.
### Markdown Knowledge
GitHub uses a markup formatting called Markdown. This is used for all text content, *including* comments. You can [read about all the markdown basics here](https://www.markdownguide.org/basic-syntax/) if you want to fully utilize it in your comments. While most of the Markdown features are not necessary for providing useful comments, it is important to know that you can:<br><br>
`CTRL + V` to paste images from the clipboard, this is useful for uploading screenshots to demonstrate an issue.<br><br>
Use `<br>` to start a new line, and `<br><br>` to create a line gap between paragraphs.<br><br>
Use `@` to request feedback from another user, this will send them an email.<br><br>

## Reporting Gameplay/Editor Bugs
While playing current releases of the game, or working within the Editor, you may notice crashes, visual defects, or behavioral defects. It is important that you can reproduce this effect consistently; as this will help isolate the cause.

### 1 - Check Existing Issues
Check the [issues tagged with "bug" tags](https://github.com/JSchoppe/CindyBrock-LegendOfTheKeytar/issues?q=label%3A"bug+-+crash"%2C"bug+-+gameplay"%2C"bug+-+editor"). If the bug you've found already exists it may be more helpful to provide your additional info as a comment on this existing issue thread. You can click on the issue and add your comment, or if you believe your bug is new you can continue to create a new issue.

### 2 - Document the Issue
[Create a new issue](https://github.com/JSchoppe/CindyBrock-LegendOfTheKeytar/issues/new) with the following information;
|    Field | Content                                                                                                     |
|---------:|-------------------------------------------------------------------------------------------------------------|
|    Title | Briefly explain the bug result and how it is triggered.                                                     |
|  Comment | Fully explain the bug result, and provide steps for reproducing this bug. Pictures can be added if helpful. |
|   Labels | Add one of three labels `bug - crash`, `bug - gameplay`, or `bug - editor`.                                 |
| Projects | Add `Cindy Brock & the Legend of the Keytar`.                                                               |

[[/resources/CreatingAReport.jpg|Shows creating an issue]]

### 3 - Wait to Verify Fix
After creating the issue it will be looked at and assigned to a creator to address. If the bug cannot be recreated more information
may be requested. If the bug has been fixed on the creator's end, they may decide to request you to verify the fix to further ensure
the applied fix is correct. When someone @'s you in a comment thread you will receive an email from GitHub, so there is no need
to frequently check the issue.
<br>`TODO - Image of Issue Comment Thread`<br><br>

## Requesting New/Updated Features
The process for requesting new features is similar to requesting fixes. Request a feature when you come up with an idea that might be interesting to implement in the game. These threads can be used to brainstorm and don't necessarily have to represent concrete tasks at first.

### 1 - Check Existing Requests
Check the [issues tagged with "request" tags](https://github.com/JSchoppe/CindyBrock-LegendOfTheKeytar/issues?q=label%3A"feature+request+-+editor"%2C"feature+request+-+game"). If the general idea already exists, feel free to discuss in the existing thread to further brainstorm the idea. Otherwise create a new thread;

### 2 - Document the Idea
[Create a new issue](https://github.com/JSchoppe/CindyBrock-LegendOfTheKeytar/issues/new) with the following information;
|    Field | Content                                                                        |
|---------:|--------------------------------------------------------------------------------|
|    Title | Briefly explain the idea/request                                               |
|  Comment | Further explain the idea, use examples or pictures if helpful.                 |
|   Labels | Add one of two labels `feature request - editor`, or `feature request - game`. |
| Projects | Add `Cindy Brock & the Legend of the Keytar`.                                  |

<br>`TODO - Image of Example Issue`<br><br>

### 3 - Peer Review
Once the idea is well formulated to discuss in a meeting move it to the *Pending Review* column on the project board. It will be reviewed at the next meeting. If the idea is plausible it will be converted into tasks; otherwise it will return to the *Open Tasks* column to be refined before being reconsidered.

## Completing Tasks
[Open tasks on the project board](https://github.com/JSchoppe/CindyBrock-LegendOfTheKeytar/projects/1) are available for anyone that is able to complete them. You can discuss the task in the comment thread prior to assigning it if you are unclear and what exactly the task entails.

### 1 - Self-Assign the Task
Assigning yourself to the task lets others know that the task is taken and who to contact about the task.
<br>`TODO - Image of Assigning Issue`<br><br>

### 2 - Working on the Task
The project board contains four columns; `Open Tasks`, `Assigned`, `In Progress`, and `Pending Review`. Once the task is assigned, move the issue to the *assigned* column. Only move the card to *in progress* while it is the task you are focusing on completing. You should only have one task in progress at any given time.
<br>`TODO - Image of Columns`<br><br>

### 3 - Peer Review
Once the task is completed, move it to the *pending review* column. You can `@` the issue creator to get their feedback or to have them double check that the task is fully completed. These issues will be reviewed in the weekly meeting and closed if fully completed.
