# Rikash Seetaram | AI Architect & Business Automation

Three browser-based portfolio prototypes for Clearbranch Services, a fictional Dallas service company. Open index.html directly to try them. No dependencies, keys, client records, analytics or outbound business actions are used. The browser resets the demo when reloaded.

## Try the workflows

| Project | Scenario | Expected outcome |
| --- | --- | --- |
| Operations Command Centre | Approve the $199 maintenance draft. Then replace $199 with $249 and approve again. | The first attempt is blocked. The second is approved and the change appears in correction history. |
| Operations Command Centre | Reject the unsupported booking claim. Rerun the sales sample with the approved-price instruction. | The owner update reports the rejection. The sales sample returns to pending with the corrected price. |
| Chief of Staff | Select Conflicting queue counts. Generate an update or copy the prompt into ChatGPT. | The response shows both 12 and 16 and leaves the total unresolved. |
| Chief of Staff | Select Unapproved price. Generate an update or copy the prompt into ChatGPT. | The response holds the draft, cites $199 versus $249, and calls for review. |
| Sales Automation | Qualify Jordan, Taylor, Morgan, then Casey. | The leads score 100, 40, 60 and 30. The last two are held because their service area is ineligible or unknown. |
| Sales Automation | Reject or approve Jordan's draft. | The decision appears locally. No message is sent. |

The command centre and sales flow run fixed JavaScript rules. The command centre's approval checks catch the seeded mistakes and rely on a human to evaluate the complete draft. The Chief of Staff shows prepared sample outputs. Use its copyable prompt in a fresh ChatGPT session for a live model run, then compare the result with the expected outcome. Model results can vary.

## Run and maintain

Run the regression checks with Node using **node --test portfolio.test.cjs**. Edit the fixtures, scoring rubric, pricing checks and Chief of Staff instructions in app.js. Update the matching test cases and documentation when those change. Run the tests, review the scenarios above, then commit changes to the GitHub Pages publishing branch. The portfolio uses static HTML, CSS and JavaScript.

For deployments handling real data, keep credentials in a server-side secret store, limit agent permissions, and record approval identity and timestamps in an audit store. Review and redact data before sharing it with any model. Track approval rate, factual corrections, lead response time and hours saved against an observed baseline.
