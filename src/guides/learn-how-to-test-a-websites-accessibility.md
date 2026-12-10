---
title: Accessibility testing training tool guide
summary: This practical digital accessibility guide will help you learn how to
  test for WCAG failures, using any tools of your choice, as well as manual
  testing. We have created an inaccessible site, to help you along
author: dlee
date: 2026-09-18
toc: false
tags:
  - Testing
  - WCAG 2.2
  - Teaching and learning
isGuide: true
---
## Intro

This guide is going to be a little different than what I would usually write, typically my guides would focus on a singular component or pattern. This time, it's a broken site we'll be looking at and I'll be showing how to report the issues and make suggestions on how to fix them. Initially, I was going to call this "Learn how to Test a Website's Accessibility", which sort of makes sense, but also indicates I would be the teacher. I'm not going to be teaching anything, I will provide some clues, but I guess the objective is to find what you can and then compare with my findings.

I've built a website for a fictional company and brace yourselves, I have intentionally made it inaccessible. Why would you do that? I hear you say. Well, firstly it's not a new idea, there's quite a few examples around the web, folks make them for various reasons:

* Show the differences between the results of accessibility checkers
* Create an inaccessible site, with a perfect automated checker score
* And, finally there are examples out there that fulfil the same purpose of this one

You'd be right in thinking this exercise felt all kinds of wrong, because it did. The development part goes against everything I have been doing for several years, which is of course something I strongly believe in and advocate for, sites that work for all. It also kinda felt fun, in an odd kind of way, not an evil genius kind of feeling, but more of a bemusement at how difficult it actually is to get some stuff wrong, when often a simple HTML element is so much simpler. 

I honestly found it really difficult to create the site, it messed with my mind a lot, in that I guess due to the field I'm in, my brain has become kind of hardwired into developing stuff with everybody in mind. An analogy could be: It'd be like asking a fire fighter to use candles on their Christmas tree and leave them lit overnight whilst they and their family slept. They know better.

## So, what it is the purpose?

At Westminster, we are intending to start running some training sessions for a group of colleagues, these colleagues want to learn how to identify WCAG issues, as well as other common accessibility barriers. We could have taken a site that's already in the public domain:

* We'd spend quite some time looking for one that contained enough failures to align with our training plan
* If we found a site in the wild, obviously we'd have no control over it, there is every chance the site would change, which would make this guide age, pretty quickly
* We'd then likely have to build an accessible version of that site, as an example of how it should be when "fixed", because we would encourage participants in the training to take note of the differences with AT, etc
* We'd have to be super careful about which site we chose, as we could quite easily get our employer in a spot of legal bother and potentially be disciplined for doing so and that's not a risk we're willing to take

A custom-built small website that contains just enough accessibility issues to start folks off in their testing journey seemed the safest bet. This site won't change (after a period of Beta testing), there will be absolutely no changes to the code, whatsoever. This enables us and potentially you, to have an unchanging platform to conduct this training on, in the hope of getting consistent results.

There is of course a lot of nuance to accessibility testing, in that it is highly unlikely that two auditors given the same platform, will write up exactly the same issues. This is, in part due to interpretation of various success criteria, two people will interpret some of the more ambiguous SCs differently. It is also in part due to their levels of knowledge, the tools they use, their experience and multiple other factors.

One important distinction that can result in two different people having slightly different results, is where they align themselves on "WCAG purity":

* The folks at the lower end of that scale may just fail everything they believe or know to be an accessibility barrier, irrespective of whether it actually fails a WCAG success criterion (SC). These follks are perhaps just starting out and have the best intentions, but sometimes knowing the difference between what is written and what is meant, in the WCAG standard takes a little time to learn
* The folks in the middle of that scale will likely know something is not explicitly a failure due to loopholes, wording, ambiguity or other nuances and still write the issue up. But they will explain that they are aware the wording of the success criterion "technically" allows this, but the "intent" of the success criterion combined with the obvious accessibility issue does not make this a non-issue and it should be addressed with a suitable level of priority. There is of course some overlap here, in that sometimes it may appear that something fails due to ambiguous wording and these folks may believe it to be a failure and write it up as such.
* The purists, these are folks that typically understand every bit of nuance, every pitfall and every loophole in the WCAG docs. Their reports will typically follow WCAG to the letter, they will likely write up other defects in advisories or similar. many of these folks will have contributed to WCAG in some way, they may haved worked or volunteered with W3C or contributed on the WCAG GitHub, etc, or they may just have been in the game forever.

When I first started testing websites, I was definitely at the lower end of that scale, I was one of those "Which SC can I fail this against" folks. I believe my intent was pure, I wasn't failing things because the website would be better for me, I was failing them to make the website usable to people with disabilities, or so I believed. But, credibility is a thing, as I learned from highly-experienced others in the field, by reading their comments discussions or posts on various platforms. I began to understand this wasn't actually helping as much as I thought it was. The main concern here was, if I just failed something against a SC criterion just because it seemed the closest fit and I was called out on it, by a vendor, the rest of my report and myself could lose all credibility and the risk would be that nothing gets fixed, which is way more harmful to those folk I'm trying to help.

Nowadays, I find myself somewhere in the middle of that scale, I'm by no means as smart as the folk who contribute to WCAG at W3C, but I do often read their lengthy discussions on GitHub, to improve my own knowledge. We do have "Weaknesses" in our reports, where we put non-WCAG issues. I explain my rationale, the effects on a user and/or their AT and I state that whilst it does not "technically" fail WCAG, it is still an accessibility issue. WCAG is not the be all and end all of accessibility, it's a minimum standard for "compliance" in many territories, not some magical standard that could meet every disabled person's needs. Here, though, we will just be using WCAG, as other stuff would obviously be more subjective.

Anyway, less about me. So the purpose of this platform is not so much to determine who interprets what in which way, it's main objective is to simply to provide a decent chunk of accessibility issues, on an unchanging platform to assist with learning or training.

## A word of warning

Unfortunately, as the purpose of the test site is to be inaccessible, it will not play nicely with all assistive technologies, there are barriers that will be difficult or "seemingly" impossible to overcome with some assistive technologies. We have not included any strobe-effect animations, as we know the effect of these could in some cases be fatal or otherwise physically harmful. By design, the experience will not be great for some assistive technology users in some parts. That is not to say that you cannot play along or just read along, but it is only fair that we provide this warning.

There are of course some issues on this site that some users may not be able to perceive, due to their disability, there may be certain noises, colour or contrast issues and other issues that will not be possible to identify to everyone. I can only apologise for that, I genuinely feel uncomfortable putting something out there that isn't inclusive for all, but the only way we can do this is by creating a mixed bag of common issues and because they are are issues, by their very definition, they're going to be problematic to some folk.

There are a couple of instances where I have implemented an "off ramp", it's genuinely difficult to not give the game away to folk who don't need these off ramps, whilst still being aware that I need to do something. If you use a non-pointing device, there is one instance where I have used an off ramp, you'll likely know it when you find it, you can either refresh the page, or find the appropriate section and specific issue in this guide and I reveal a little trick I created, it's not perfect, but it's something.

Similarly, if you are a screen reader user, there is one instance that is particularly bad, when you encounter it, find the appropriate section and issue in this guide and again, I have implemented a way to allow you to continue without the awful mess I created, and hopefully if you have an effigy of me, you won't be burning it, now.

If anybody discovers these off ramps, by accident, they're not really part of the guide for learning or testing, they're just there for others who may be blocked from participation, so any effect they have should be ignored, just pretend they are not there.

### Another word of warning

The site I made is ran by a couple of fictional tech bros, so expect some gentle mockery of that scene, just for funsies. The words on that site in no way reflect the views of anyone involved on this project, they're there just because some (not all) voices in that scene do say those things. don't worry, there's nothing to bad, it can just on occasion use dismissive and patronising language.

## So, let's dive in

Firstly, this isn't a test, as such. Please don't submit your report to us, we won't be marking it or providing feedback on anything, as we do not have the time.

Secondly, there are only two rules, the first being "Thou shalt follow this guide in order" and the second being "There are no other rules". You are free to test with whatever tools, assistive technologies and manual methods you see fit. If you find one tool that finds every single issue, awesome, use that and please do share it with us. I jest, you won't find a single tool to get you through this, that's just wishful thinking. 

### Do I need to find all of the issues?

Nope. This isn't a competition or even a marked test, don't put yourself under pressure, find what you can and then when you cannot find anything else, compare your findings, with ours. This is more applicable if you are just starting out, we all have to start somewhere, we mostly all get stuff wrong and sometimes, we can go down a rabbit hole learning about something we haven't previously encountered.

### What do I need?

There's quite a bit of flexibility here:

* Firstly, and most importantly, a desktop or laptop, I wouldn't advise using just phone or tablet for this, although you can of course use them in addition to an actual desktop or laptop 
* A keyboard or an alternative input device that uses the keyboard API (Voice input software, switches, etc)
* A semi-automated or automated testing tool can help
* A browser
* A screen reader that works best with your chosen browser
* A way to test colour contrast
* The ability to resize your browser window and zoom
* Access to the [WCAG 2.2 docs](https://www.w3.org/TR/WCAG22/)
* A way to record your issues (we use Word)

If you unfamiliar with semi-automated tools, [we have this introduction to semi-automated tools, which should help](https://www.makethingsaccessible.com/guides/semi-automated-accessibility-testing-tools/).

### What are you going to use?

I will obviously test the horrors I have created and record them, so this is what I will be using, I'll also provide alternatives, where possible:

#### Hardware

* My laptop (MacBook)
* An external monitor
* A mouse
* A keyboard

#### Browsers

Primarily, I will be using Chrome, but once I need to fire up a screen reader, I will be using Safari, if you are using Windows you can use [NVDA (free)](https://www.nvaccess.org/download/) and Chrome (This can change due to the results of the annual WebAIM Survey, so please do check that is still the recommended pairing, (if you are accessing in 2026 and beyond) or [JAWS (Paid or possible free trial)](https://support.freedomscientific.com/Downloads/JAWS) and Chrome. It's important that you get the "pairings" right, so just to be super clear:

* Safari and VoiceOver (MacOS)
* NVDA and Chrome (Windows) (may change again, in the future. It used to be Firefox, so it is still absolutely worth testing with that pairing)
* JAWS and Chrome (Windows)

For the most part, you can use whatever browser you want, as long as it is a current browser, such as Safari, Firefox, Edge, Chrome etc. You shouldn't dust off your Internet Explorer install, because pretty much everything will be broken in every conceivable way. But once you are using a screen reader, make sure you are using the advised pairings from above. You only need one screen reader, we're not comparing those.

The [current screen reader/browser pairings are here[(https://webaim.org/projects/screenreadersurvey10/), but these surveys take place every two to three years, in fact, at the time of writing, we are awaiting the next survy to be published, [check all screen reader surveys, here](https://webaim.org/projects/).

#### Tools

* Axe DevTools (browser extension)
* Microsoft Accessibility Insights (browser extension)
* Chrome DevTools (this is accessed by either pressing <kbd>F12</kbd> on a webpage or right-clicking and selecting "Inspect"), the process is the same for other browsers, however, they may have slightly different wording in the context menus. I provided install guides in the previously linked guides, if you are unsure
* [Color Contrast Analyser,](https://www.tpgi.com/color-contrast-checker/) this is an installable tool, if you cannot install software on your work machine (like me), then you can use either a colour contrast checker extension, from your chosen browser's extensions store or better still, the [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/), which is web-based

I will identify which tools or methods I used to find the issue. I will at times use bookmarklets, which are just small scripts that mostly serve a single purpose. To install these, you simply drag them (or use the context menu) into your bookmarks bar and when you want to use them, you just click them. I'll provide a link to each that I use, when I use it the first time.

#### Resources

* [WCAG 2.2 Quickref, I've filtered this to only show Level A and Level AA](https://www.w3.org/WAI/WCAG22/quickref/?currentsidebar=%23col_customize&levels=aaa), that's not because AAA isn't important, it's just that in the trenches you will mostly be fighting against Level AA enemy combatants (AKA legal conformance), the AAA stuff is a bit like the elite special forces combatants, in that we know they are there, but we barely ever see or encounter them (sad, but true)
* I'm not using this, but if you are just starting out, you may find the [A11y project's Accessibility Checklist](https://www.a11yproject.com/checklist/) to be useful to know what to test for

### Be comfortable with your choices

It can be overwhelming at first, so many new tools to use all at once and so much to learn. This is why I have reduced the tools I'm going to use down to the bare minimum, so I don't overwhelm you with too much, if you are new to the game. I tend to use more tools than this, more browsers and more devices, but this is what I would consider to be an absolute minimum, for this guide. 

### I don't know how to use a screen reader, or even a keyboard

That's not a problem. We can link you to some handy guides that will show the keyboard strokes for each screen reader. I wouldn't get too wrapped up in all of the shortcuts, at this stage, we will just need the basic navigation commands.

* In all three screen readers and standard keyboard-only navigation the <kbd>Tab</kbd> key will move from one interactive item (links, inputs and buttons, etc), to the next. The "next" item will typically be determined by the DOM order, but can also be manipulated via scripting or even CSS.
* In order to "reverse" back up the page, the <kbd>Shift</kbd> key should be held down and then pressing <kbd>Tab</kbd> will reverse the direction. This also applies to standard keyboard navigation and all three screen readers
* <kbd>Enter</kbd> and <kbd>Space</kbd> will fire the "click" event on some interactive items, a `<button>` will respond to both those keys, a link will only respond to <kbd>Enter</kbd>. Again, this applies to both standard keyboard navigation and all three screen readers
* <kbd>Esc</kbd>, **should**, close items such as modal dialogs and other components that you may encounter, especially those that overlay other content

#### Full keyboard controls for each screen reader

Take note of the "modifier" key combination, you will need this to, to read non-interactive elements, navigate some elements or you may need to switch "modes" in JAWS or NVDA (VoiceOver does not have a manual "mode" switch).

* [NVDA - Keyboard shortcuts, Deque](https://dequeuniversity.com/screenreaders/nvda-keyboard-shortcuts)
* [JAWS - Keyboard shortcuts, Deque](https://dequeuniversity.com/screenreaders/jaws-keyboard-shortcuts)
* [VoiceOver - Keyboard shortcuts, Deque](https://dequeuniversity.com/screenreaders/voiceover-keyboard-shortcuts)

<div class="callout__tip"><span class="callout__icon"><strong class="visually-hidden">Tip: </strong></span><span class="callout__text">For some reason it is necessary to enable "Tab key navigation" on a Mac, so if you haven't already done this, then click the Apple icon > System settings > Keyboard and then toggle "Keyboard navigation" switch, to the On position. If that doesn't work, your browser may have a control switched Off, so enter the Settings for that browser and locate the toggle switch that will have a name similar to "Press tab to highlight an element in a webpage", that is available in Settings > Advanced in Safari</span></div>

### So, we good to go?

Pretty much, yeah. just a couple of things to consider:

Consume everything, read it in your usual way and then with a screen reader, always read along with the screen reader. I'm trying desperately not to give the game away, but here are some friendly tips, which should be especially useful for those of you that are newer to the field:

* Look and/or listen for unexpected behaviour
* Pay attention to colours and their contrast
* Test fully with a keyboard only, does everything work, can you see where you are and does anything odd happen?
* Test fully with a screen reader, anything to report?
* Adjust the browser size, adjust the zoom levels, test again when you have adjusted the sizes (320px width & 256px height is an absolute must), does everything act the way you expect, anything missing? To achieve these sizes simply set the page 1280px width 1024px height and then set zoom to 400% because 1280 / 4 = 320, etc. If you are unsure how to get precise viewport widths, I open the DevTools before shrinking the window down, this displays a small bit of text showing the current size
* Can you complete all actions?
* Use your automated tools, remember they only test a snapshot of how the site is at the moment you run the scan, they cannot open widgets for you, open them manually and test again
* If you understand HTML and/or ARIA, feel free to examine the DOM, feel free to validate the HTML at [the HTML validator](https://validator.w3.org/), which may help highlight some issues
* Don't get too hung up on the tools, they can only get you so far and honestly, they won't get you far at all, here
* Record your notes, just type them up somewhere, for comparison later, don't even worry too much if you don't know which SC to fail something against, just do what you can, it's a learning exercise, not an initiation test
* If you find anything that smells funny we have tonnes of guides on here, feel free to consult them or indeed, any other accessibility-related websites, to learn a bit about the issue
* You tested an element on one page, it now appears on another, it looks the same, but is is?
* Take your time, it's not a race, it's a learning exercise

### How should I structure my findings?

There are a multitude of formats that accessibility professionals use to write a report, some may write a brief description in a spreadsheet, some may write a lengthier one, others may use word processing software such as MS Word or Google Docs, etc, but just use whatever you have access to, or are comfortable with. As I am going to provide the answers in a particular structure, it would likely be most useful if you did the same, here's the structure I'll use:

* Site wide

  * Anything that is in the `<head>` section that appears on more than one page (I say this, as there's a clue in there, somewhere)
  * Anything in the `<header>` and/or primary `<nav>` (if it appears on more than one page)
  * Anything in the `<footer>` (if it appears on more than one page)
  * Anything to do with the site structure (if it appears on more than one page)
  * Ordinarily, we record the theme in sitewide issues, if a particular colour is used throughout the site and for whatever reason this colour often fails contrast requirements (if it appears on more than one page). You absolutely can do that if you want, for the most part, I'm just going to record those issues on a per page basis, as I wanted to provide some flexibility for all users, some users may wish to take this a page at a time, others may only revisit this at the very end
  * Anything that is or should be present on all pages
* Pages

  * For each page create a section, that section should be the name of each page and would list all of the issues that are specific to that page. So, if you were to find something between the `<header>` and `<footer>` on a given page, record that there, equally, if you find something outside of the `<header>` and `<footer>` that is only present on that specific page, also record that there

Please don't get too hung up structuring your findings, if you record something in a different section, that's not wrong, I'm sure many accessibility professionals record things in different ways, using different structures. The structure isn't as important as finding issues. Sometimes I end up with something recurring across several pages that could have been in the sitewide issues, I try to keep them in our format, but sometimes testing can lead you down rabbit holes and we're all human, sometimes we can forget we had encountered an issue on a previous page, especially when the site has lots of issues and pages, etc.

We use a Word document, just because that's our preference. You can write it on paper if you so wish, the only thing you should aim to follow is the structure, just to make comparing a little more logical.

### One final word of warning

Be as alert as you can be, explore as deeply as you can. There are several issues on the test site that are intentionally difficult to find, some are quite deceptive, some will intentionally sail through pretty much any checking tool's scans. Remember, it's the gotchas that getcha, muahahaha.

### I'm ready to go, give me the link

I have added a toggle switch, which will fix the issues, using JS and/or CSS, don't test this, it's not part of the site (it's not inaccessible, anyway), it's there to learn how some things could be resolved. Ideally, you wouldn't use this until you have tested all pages, as some changes are visual changes and may give the game away. When that switch is toggled to the "fixed" position, it will apply across all pages, I have added a modal which will fire on page load, when the switch is toggled to fixed, it simply asks if you want to continue accessing the fixed site, select "no" and the fixes are gone, select "Yes" and everything will be in the fixed state. I felt this was a useful addition, as some folks may wish to check the answers after testing each page or users may simply forget to toggle it back off, I know would.

<div class="callout__info"><span class="callout__icon"><strong class="visually-hidden">Info: </strong></span><span class="callout__text">This is all pretend, no agreements are legally binding or intended to be.</span></div>

[Our test site, MakingThisAccessible, presents, ProblematicA11y](https://makingthisaccessible.com/), sorry, not sorry.

### I've finished testing, I'm ready to compare

Each accordion below will include the issues in that specific setion, using our format.

## Sitewide issues

<h3 class="accordion">Sitewide answers</h3>
        <div class="accordion__panel">
          <div>
            #### There is no secondary navigation present

The only method of navigation is the primary navigation in the site's header, this fails SC 2.4.5 Multiple ways (AA). 

##### How to find

This is something  I would find on "Visual inspection", I would actively look for a secondary navigation as none of the tools I use help me, here. Perhaps paid solutions do, but I'm happy just looking for a secondary naviagtion, it could also be confirmed non-visually, by bringing up the Rotor or Elements Panel, etc.

##### Solution

I Added links to all site pages in the footer. Other solutions could be use of a Sitemap, a Search function or links to all pages available in the body of the Home page. I chose the footer approach as it's much easier than creating a whole search function for just a few pages and ordinarily, I'd create a Site Map, too.

#### The focus indicator typically has low contrast

The Focus indicator, which is present sitewide is typically the colour #EE6C4D (orange), against either the #FAFAFA (white), #E0FBFC (light blue) or #98C1D9 (pale blue) backgrounds, which results in a contrast ratio of either 2.92:1 or 2.81:1, and 1.59:1 respectively. The "Minimum" contrast for focus indicators is 3:1, so this fails 1.4.11 Non-text Contrast (AA)

##### How to find

I use a combination of visual inspection, the DevTools and a contrast checker. If focus indicators are very dark on a very light background I know they are fine, but seldom is this the case. I will right click, Inspect Element and then in Chrome in the `:hov` tab within the Styles panel, I will force the element to have `:focus-visible` and `:focus`, I will then use Color Contrast Analyser's eyedropper tool to get the background of the element and or its adjacent colours and also the focus indicator's colour itself. The tool will then give me the calculation. Sometimes, the DevTools will display the contrast calculation against the background, but oddly, it's a bit temperamental with that.

##### Solution

I changed the focus indicator to a mid blue colour (#3F6098), which easily passes against all light backgrounds. Imagine the orange is a brand colour, we may get a bit of push back, here, as "it's our identity", but, sure, use orange, just don't use it to convey information against light backgrounds, as seldom will it pass against light backgrounds. On a personal note, I don't know why, but I tend to struggle with orange and black, but I left it in, as it isn't about me.

#### Mobile nav button has AccName mismatch

The Hamburger "mobile" viewport button has an accessible name that does not mach the visible label, this fails 2.5.3 Label in Name (A). The control contains an image as the only label with the text "Menu" and the AccName computes to "Site navigation", which creates a visible label & AccName mismatch. Additionally, if you were thinking along the lines of "This is an image of text", I wouldn't fail it against 1.4.5 Images of Text (AA), as there was an image of the hamburger icon in there, which is "significant other visual content", and ubiquitous enough to be universally understood. Additionally, it was a single four character word, inside a button, with said accompanying icon, in the regular place a user would expect to find that control. Had it just been the text, then I would absolutely fail it, but the icon was sufficient visual information to understand the control. I mean, we could have removed the text entirely and it wouldn't have failed anything at all, because the icon is the label and the AccName could have been "Site navigation", but we're not here to find out how to pass something, because that doesn't help people at all.

##### How to find

I use the Accessibility pane, in the DevTools, the Element Inspector (also in the DevTools), read the HTML or use a screen reader to identify mismatches. I have to use visual inspection with each of these, as I need to be able to read what is visually presented and then determine what is actually computed to find a mismatch. An alternative could be Accessibility Insights, in the Ad Hoc tools panel and choose the "Accessible Names" option, which will display the AccName next to all interactive elements. Just remember, you're going to need to shrink the screen down or zoom enough to trigger the "Mobile" breakpoint, to have this displayed.

##### Solution

Because I have full control of the source code, I replaced the image of both the text and the icon with just an image of an icon, I then removed the visually-hidden class from the actual text, and used that actual text as the only computable value for the accessible name. So it is now actual text, visible and an exact match for the AccName, which is of course, a best practice.

#### Current page indicator

The current page indicator in the main navigation (thick underline) has colour of `#EE6C4D` and background is `#E0FBFC`, which results in a contrast ratio of 2.81:1, this should be a minimum of 3:1, this fails 1.4.11 Non-text Contrast 

##### How to find

I would typically use Color Contrast Analyser to get both the background and foreground colours of the indicator, very similar to how I would get the contrast of the focus indicator, but obviously I wouldn't have to force a state on the element as the indicator would be persistent on the current page.

##### Solution

I changed the colour of the current page indicator to a darkish blue (#406098) which gives us a contrast of 5.78:1, which is much more perceivable

#### Help button not available at 320px wide viewport

Help button: 1.4.10 Reflow (Help button is not available at 320px screen width), which is a loss of both content and functionality.

##### How to find

This one is visual inspection for me, although using the Rotor, etc, would also work. It does require shrinking the screen down or accessing on a smaller device and comparing. If something is present on a larger display, but then missing on the 320px display, I would typically run both screen sizes side-by-side.

##### Solution

I ensured that this "widget" now displays at all viewports, although this success criterion only requires that if it is available at any other viewport size, then it must be available at a viewport size of 320px(W) * 256px(H), which is oddly specific. Another alternative could be Just bin it altogether, which is kind of the nuclear option, but in this instance, one may question what purposes it serves and we could absolutely recommend presenting the content another way.

#### Instructional text requires sight and colour perception

Within the Useful information" section: There is instructional text that informs a user to "Click the blue button", this fails 1.3.3 Sensory Characteristics, as not all users have vision and not all users that do have vision can perceive colour.

##### How to find

Reading the entire page content or listening with a screen reader is necessary for this one. Anything that provides some form of instruction, that requires vision or hearing to locate or otherwise understand for the operation of the site is what I would be looking out for.

##### Solution

This is a very easy change, it just requires us to rethink about how we provide instructions and avoid using decriptors that are colour, shape, location or indeed any other words that would require a specific sense to identify the element. I changed the text to "Click help button, below". Does "below" require sight? No, it doesn't and that is because we have a right to left and top to bottom language. In the contexts of the web, the HTML document is structured in such a way that "below" typically just means after and "above" just means before. I wouldn't really advocate use of "left" and "right" for adjacent elements, as more often than not, when the site changes to "mobile" layout, everything ends up in a single column, so "left" or "right" could be anywhere. I wouldn't fail an image that said "from left to right" and then listed the names of everyone in the image, as that is a reasonable way to explain an image. If it were controls or other elements, then of course, we need to write that up. I don't have a great deal of experience with internationalisation, if you're working on a multi-national site, that has lots of languages, then using "above" or "below" probably wouldn't be the best call, as some languages read from bottom right to top left, so bear that in mind (although I know we can script for different languages, etc).

#### Disclaimer text does not resize

The text within the "Disclaimer" section cannot be resized to 200%, which fails 1.4.4 Resize Text. this is due to the usage of vw units in CSS. I made this intentionally difficult to find, in that it nearly doubles in size, but not quite.

##### How to find

I tend to zoom the page in way beyond the required 200% and then look for things that have not scaled correctly with the other content. Should I find something that stops scaling at a certain point, I then inspect the CSS whilst resizing or altering the zoom level, to find the correct style for that breakpoint. I then determine if our item of interest fails, by reviewing the CSS and checking whether the styles prevent scaling lower than 200%. This one applies at any viewport, so if the element does not resize to at least 200% at any given viewport, then that is an failure.

##### Solution

I replaced the `vw` units with `rem` units so now everything will resize correctly

#### Facebook link icon has no contextual AccName

The Facebook link icon, which is in the footer has no useful accessible name, which fails 2.4.4 Link Purpose (In context) (Link does not have programmatically determinable purpose, it contains an icon, but the icon's alt text is "."). I intentionally put the full stop in the alt text's value, as having a link with no AccName would trigger an error with semi-automated tools, but having any old value in there, sadly sails through.

##### How to find

Ordinarily, Axe or whatever would flag an issue with a link having no AccName, however, as there is a single character in the alt's value (full stop), this actually fools Axe into ignoring the issue. I'd likely pick this up on a screen reader, unless I was looking at the HTML for something else close by and spotted it.

##### Solution

Nice easy one here, simply replace the full stop (or period) with the text "Facebook" and now it will make sense to users that cannot see the icon

#### Facebook and Twitter icons have a small click area

Facebook icon & X/Twitter icon: 2.5.8 Target Size (Minimum) (Target size is 22px, there is no target offset between these sibling elements, the TikTok icon is also 22px, but has a left margin of 2px, which passes) .

##### How to find

There are several ways to find this one. One way I often use is to look at things I "think" are small, I will then Inspect the element and look at the box sizing model, in the CSS pane. Once I have established the size of the element, I'll check for any margins or gaps, etc.

Another way is to use [Adrian Roselli's 24x24 pixel cursor bookmarklet](https://adrianroselli.com/2022/05/24x24-pixel-cursor-bookmarklet.html), which is super nifty. I do use it myself, but sometimes I forget and do it the manual way. I highly recommend reading Adrian's article, which also tells you how to install it, if you are unfamiliar with bookmarklets.

##### Solution

I changed the size of each icon to 1.5rem, which is equivalent to the 24px minimum (which I feel is still a bit small) and I also added a right margin of .125rem (2px) to each link to create an offset (both size and offset are not required, only one is). This is one of those cases where it's enough to pass, but could be a lot better. This is where looking at 2.5.5 Target Size (Enhanced) should be our first port of call, it would require a minimum click/tap area of 44px, this is what we did on this site. I believe Apple, Microsoft and Google have developer guidelines for user interface components and they all recommend values that are around about the 44px - 48px size, give or take. so in this case, yes, I have made it pass, but no, it's not great and we should do better.

#### Accessibility link in footer becomes obscured

Within the footer, in the "Useful information" and section on a larger screen, the Accessibility link is wholly obscured by the pointless popup widget, so this fails 2.4.11 Focus not Obscured.

##### How to find

There are a few ways to catch this, perhaps the easiest is to simply <kbd>Tab</kbd> through the page, when focus seemingly disappears and my Spidey-senses start to tingle, I will then expolore further. My preferred method is to then Inspect element on the pop up and find its outermost container in the HTML. I will then right click that line of HTML and select "Delete element" from the context menu and then I can visually identify what is underneath. If there is anything interactive underneath, then we fail it against this (if, the item is "wholly" obscured).

##### Solution

I changed the element static, in the CSS, so now it cannot obscure other elements and the accessibility link is fully visible    

#### Accessibility link has no focus indicator

The same Accessibility link that we have just made visible, from the previous issue doesn't have a focus indicator, perhaps that's why they hid it? Ooops, that was me, wasn't it?

##### How to find

Visual inspection is likely the only way to find this, although we could also force the `:focus` and `:focus-visible` states on the element and inspect the CSS. We would then find a an outline is set to the `:focus-visible` pseudo selector and notice that it has an outline, with a four character hex code. That fourth character is the alpha channel and zero means transparent. So, technically it has a focus indicator, but it's just invisible and this requirement requires that indicator to be visible. Visible to who is a whole other debate, as vision differs from person to person.

##### Solution

I actually moved the element into the list of links close by (as that's where it actually should have been, before I started my skullduggery making things horrible) I added a class the same as its sibling links, to ensure styles match and now the focus indicator is applied. Super useful things for keyboard users they are, imagine how much usable a system is when folk can actually be sure where their focus is before pressing a button to activate the control.

#### Chatbot's heading does not describe the topic or purpose

The chatbot isn't a chatbot at all, is it? It's just a bunch of FAQs and we can't ask it anything, so the heading is misleading, isn't it? This fails 2.4.6 Headings and Labels, because it's just wrong. Sure, to many it will be a minor annoyance, but to others it could be hugely frustrating. I have to say, I do not know if this SC had this particular scenario in mind, but let's take a blind screen reader user: They open the popup and discover the heading says there is a chatbot, only they cannot find a chatbot, do they realise that it's just a rubbish heading, or do they think they are being excluded from using it, as it is completely inaccessible? Could they spend lots of time searching for something that isn't actually there?

##### How to find

Open it up, read the heading, determine what the contents are and make a judgement call. I say make a judgement call as there will be instances where the heading may be a little vague or not the best choice of words, that will likely require your discretion as to how misleading that is. In this case, it's not ambiguous, there is no chatbot. Pretty much every clickbait daily rag (newspaper) would fail this SC, as the headline barely ever accurately summarises what actually happened, but gotta keep that ad revenue coming in, I guess.

##### Solution

I changed the text content of the heading to "our FAQs", which is what it is. I would still request this be binned off, though, as FAQs could live on a page of their own, there is no need to add complexity with modals for something like this

#### Character key shortcut present

The "h" key was mapped to advance focus to the so-called halp dialog, as "h" was used without requiring a modifier, too, then this fails SC 2.1.4 Character Key Shortcuts (A), this may have been difficult to find, if you had typed a "h" at any point, you probably would have noticed, otherwise, it could have easily been missed. Ordinarily, if a dev team implements shortcuts, then they will at least somewhere mention them in most instances, I have actually found mention of them in comments of the site's HTML, and nowhere else, I have also discovered failures by accident, by typing into form inputs. The issue with this SC is some to minimise activation of functionality by accidentally pressing or commanding (voice input) "printable" characters into a web page. Without knowing about that bookmarklet, maybe you missed it because you never used "h" in the form or maybe you got really angry because you did use "h"?

##### How to find

Honestly, this one is hard and I have my doubts that any single method of testing would be robust enough to test comprehensively. I use a bookmarklet for this, which does run a script that simulates every "printable" character. Every single symbol, letter and all of its variations, every number and each of the "spacing" elements are "printable". This makes it difficult to test, comprehensively, as in reality, we'd need to manually enter every single printable key on every single page. Not only that, but what if certain regions of the page have key events tied to them?

The best I have got is [this bookmarklet](http://3needs.org/en/testing/code/kb-shortcuts.html), which I run on each page, but I do have my doubts.

##### Solution

The solution I opted for was to map the "6" key (commonly used for "Help", across Gov UK sites) with the `accesskey` attribute, as that requires defined modifier keys which will depend on operating system and/or browser. Another solution could have just been to do away with the shortcut. What I never did, which I absolutely would in the real world, is tell people that this shortcut exists, otherwise, there's little point in having it, also, that instruction would need to be in visible text, not ARIA, because then it would still exclude the majority of folks.
          </div>
        </div>

<h3 class="accordion">Home page issues</h3>
        <div class="accordion__panel">
          <div>
            #### Image lacks alt attribute or alternative

The circular image on the home page (which is just some rubbish blue graphic with some laptops in the circle, looking kinda techy) lacks an `alt` attribute, so fails  1.1.1 Text Alternatives.

##### How to find

Axe actually finds this one, for us. Using a screen reader would also give us a decent clue and the HTML validator is still useful for this, as the `alt` attribute is required on an image, even if it is a null value. I use the [Web Developer extension in Chrome](https://chromewebstore.google.com/detail/web-developer/bfbameneiokkgbdmiekhjnmfkcnldhhm), to quickly send a page to the validator as it finds many HTML violations, some of which are accessibility failures.

##### Solution

There is no doubt about it, this image is decorative, it serves on informative purpose, so I have added a null `alt` attribute `alt=""`. We could of course have also used `aria-hidden="true"`, but I like to stick to using `alt` on images. Irrespective of whether an image is decorative or informational, we should make sure it is exposed correctly or not at all, as some screen readers will just read out the filename, and often filenames mean nothing, especially after being ran through various processing steps where an image may end up being called "jggasd763737bdjwjy6u9.png"

#### Heading becomes cropped at 200% zoom

The primary heading escapes the viewport when the viewport is zoomed to 200% and becomes cropped. This fails 1.4.4 Resize Text and occurs when the viewport is between `35em` and `55em`. The text is "cropped" because the CSS `overflow-x` property is set to `hidden`. This particular SC does not care that the text spills out of the viewport, as long as a user can horizontally scroll the viewport. In our case, the horizontal overflow is hidden, so part of the content is lost.

##### How to find

Manual checks are the best way I know of to find this. I set browser zoom to 200% and then slowly decrease the size of the viewport, looking for any text that becomes truncated, cropped, or is otherwise rendered unreadable as it overlays other text elements, etc. Not all browsers let you shrink the window down all of the way, so it is necessary to use the Responsive Viewer, to shrink the viewport down further than resizing the window will allow

##### Solution

I reduced the `font-size` at the `35em` to `55em` breakpoint and removed the `overflow-x` property, in the CSS, which is a nice easy win. Just removing the overflow property would have been suffice, but

#### About us link uses colour alone to communicate information

The About us link in the "What we do" section uses colour alone to communivcate something, and that something is that it is a link, so it fails 1.4.1 Use of Color. As there is no underline or any other distinguishing feature, other that a subtle change in hue (`#110054`) from the surrounding body text (`#1A1A1A`), this of course would be difficult to identify by some users, especially those with vision disabilities. The contrast between body text and this link is just 1.04:1

##### How to find

Axe has kindly flagged this one for us, which hopefully you may have spotted. Alternative ways are <kbd>Tab</kbd>ing around, discovering a link that didn't look like a link and then testing the contrast of that text and the surrounding body text, if it is below 3:1, then it fails, assuming there are no other distinguishable features. Obviously an underline would pass this SC, so can things like italic, bold, a different font or indeed other stylistic features. Just a note on bold and italic, I feel this one can resquire a little discretion. If for examply in that passage of text there are multiple instances of bold and/or italic, then the problem moves from "surrounding body text" to close by text that is visually identical. If on a page the only use of bold and/or italic is used to indicate something is a link, then this passes, if those same styles have been used to add emphasis to other words that are not links then this probably fails as how would a user know which are links and which are not? There is a gotcha with this, too, if the colour is identical to surrounding text and there are no other distinguishing features, then it cannot fail this, as colour isn't being used to communicate anything. It's dire, but it is what it is, definitely still push for it to be changed, because remember, conformance is nver the goal.

Finally, don't be tempted to fail a bunch of links in a site nav when they don't have underlines, as these are typically "self-contained", their position, layout and even their names typically makes them easy to understand as a site nav. This can of course apply to other similar widgets such as breadcrumbs and some lists, etc.

##### Solution

I added an underline to the link, as that seems the best way to indicate that a link within some text is actually a link? Maybe that will catch on, one day, huh? I also changed the colour, slightly, although this would not be strictly necessary, as Use of Color cannot apply if there is something other than colour, and our underline. Whilst I do have artistic license here, I could easily have made the link significantly more perceivable, but I'm trying to pretend I'm working with clients that will push back on Best Practices, the links on this site have a number of visual identifiers, including higher contrast, bold text and a thicker, brighter underline, which will certainly help most users identify them

#### Visual heading "How we Excel" not marked up as a heading

The heading "How we excel"  is not marked up with a heading tag, it uses a paragraph <code><p></code> tag, instead, so this fails 1.3.1 Info and Relationships. Just a point, this SC doesn't require the heading to be the correct level, however, when we write it up for not using a heading tag, we can absolutely tell them what it should be.

##### How to find

Accessibility Insights is useful for this, if you click the extension's icon, a small pop out menu appears, it's the "Ad Hoc Tools" option we're interested in, here. Click that and toggle the Headings switch and each heading will have a box drawn around it, with the heading level. The "How we excel" heading has no box and is therefore, not a proper heading. Alternatively, I also right click > Inspect Element and look at the HTML to determine whether it's an actual heading or the Web developer extension has a similar function.

##### Solution

I changed the paragraph element to `<h2>` element, as that would be the correct heading level in this situation.          

#### Visual list not programmatically determinible

The visual list, in the "What tech do we use" section is visually formatted as a list, but is not programmatically a list. This fails 1.3.1 info and Relationships.

##### How to find

Listening to the page with a screen reader or inpecting the HTML. I don't have a tool I use for this, although I'm sure I once had something that did outline lists.

##### Solution

I changed to the `<div>` tags to an outer `<ul>` and each item to a `<li>` element. A screen reader user now navigating by lists would be able to find that, also when a screen reader user is navigating with their virtual cursor, it will be announced as a list and emumerated, so "List, 5 items...".

#### Primary heading contains inadequate contrast

The site name "Problematically" uses two colours for stylistic purposes, the last four characters "a11y" (the numeronym for accessibility is orange `#EE6C4D` and that orange has a contrast of 2.92:1 against the page background `#FAFAFA`. This qualifies as large text, as it is both bold and greater than 18.66px or is larger than 24px, so the contrast only needs to be 3:1 to meet this SC. Just a note, here, when I was making the test site, I considered intentionally making the font not meet the bold and/or size requirements on "mobile", as sometimes we may find a "large" font that passes on a large viewport, against the 3:1 requirement, but then we shrink the viewport and suddenly it fails against the now required 4.5:1, as the font is smaller than required. This is something to bear in mind when testing, if something passes the 3:1 on a "desktop" does it also pass on "mobile"?

##### How to find

The tools I use don't appear to help, here. I don't regularly use WAVE, I have it installed but I barely use it. It often catches contrast issues, but this time, it hasn't, nor have any of the other semi-automated tools. Manual checking with a colour contrast analyser is required to catch this. i discussed this process, earlier.

##### Solution

For this, it's as simple as making the orange colour darker. I went with `#ec5b36`, which gives us a "conforming" contrast of 3.28:1, but remember, contrast values aren't the goal, they're a minimum conforming level and it will help more people if we made it even darker. Just a note, throughout this site I used CSS custom properties (variables), so I'm not actually changing every single thing, I often make a change to the variable's value and it fixes many things

#### List bullets lack adequate contrast

Another contrast issue, here. the little bullets for the list lack a minimum contrast of 3:1. I could imagine a world where somebody argued they don't matter, other factors make it clearly a list. Sure, indentation, spacing, short sentences without full stops and on new lines are a good indicator, but HTML's default bullets were accessible to start with, they exist for a reason, both in printed media and digital media, so, if they are in some way visible, then they need to have adequte contrast, which is 3:1. This of course does not apply for lists that have the bullets removed completely, such as nav menus, etc, as this SC can only apply if the contrast is too low, not if something isn't there.

##### How to find

Manual checking, again, using a contrast analyser will give ius the answer we need.

##### Solution

As with all these other contrast issues, we simply increase the contrast to something more perceivable, I used the same colour `#ec5b36` as I did previously for the "A11y" part of the Problematically page title, as this was a variable I had used.
          </div>
        </div>

<h3 class="accordion">Services page answers</h3>
        <div class="accordion__panel">
          <div>
            #### The page language is not set to English

The content of the page is English, yet the value of the `lang` attribute is set to `es` (Spanish), so does not accurately inform assistive tech of the correct language. This can cause some screen readers to use the wrong accents or language packs, etc. this fails SC 3.1.1 Language of Page (A). This is not something I recall ever encountering, I have found instances where some pages omit the lang attribute, altogether, but given we all make typos, it is possible to find a stray page with a typo in the value.

##### Solution

A nice easy fix, here. We just change the value of the lang attribute to en, which is of course, English. 

#### Help modal not consistenly identified

The modal's trigger is called "help" on other pages, however, here it is called "just holla at us" and is therefore not consistently identifable, despite serving the exact same purpose. this fails SC 3.2.4 Consistent identification (AA). Consistency is key to help users build an understanding of how to operate sites, what to expect when they interact with controls and also to help them locate information or functionality, easily. Mixing names for controls that do the exact same thing could cause confusion and increase the cognitive load for users.

##### How to find

Visual identification. Honestly, don't worry about this too much, it's not like you need to rememeber every element on every page to find this. Sometimes I do quick click thoughs, focussing on a section of the page (header, as an example) and quickly flick through all of the pages to determine whether anything is off and then repeat for other repeated sections. I don't have the best memory, so I just scan chunks that work for me, yours may be smaller or larger, whatvever works best for you.

#### Solution

Simply change the text label to match what it is on other pages. This is where it can be useful to revist our earlier notes, as we don't want to say "Change the accessible name to 'help' so it matches other pages", as earlier, we recommended that is be changed to "Our FAQs", so naturally, we want to recommend this is also changed to "Our FAQs".

#### The voucher code is an image of text

There is no reason this image cannot be text, it's a regular font and something that a user would potentially want to copy to their clipboard. This fails SC 1.4.5 Images of text (AA).

Manual checking by Inspect Element and when the HTML opens up and we determine it's an image, we make a call on whether it needs to be an image. Obviously it doesn't, as the font is just a regular font off my system. The Web Developer extension does have a suite of useful tools, in this case, in the Images tab, you could outline or remove all images on a page, etc. I seldom do that, I mostly read the code or pick it up with a screen reader, although, don't rely on a screen reader as that will only help if the item has a role that indicates it's an image, it could be a CSS image or some other skullduggery.

##### Solution

I just changed this to a regular text node, I used a `<span>`, but it could be any other node that holds text.

#### Voucher code has low contrast

Another instance of low contrast, here. The voucher code has a contrast of 2.92:1 and as with most of the contrast issues, here, I'm solving it by simply changing a variable. This SC does also apply to images of text, there is of course nuance, in that it obviously doesn't apply to images of text that are photos of text the developers, etc, have no control over, but in this instance, it applies, because somebody made this image for this site.

##### How to find

Again, I use Color Contrast Analyser for this.

##### Solution

This text is "large" text and when I changed the variable, I ended up with 3.28:1, which passes, but remember, that's not the goal, the goal is to make it usable for as many folk as possible, so having more contrast will be better.

#### Page has cropped text at 320px viewport width
When viewing the page in Relow sizze (320px x 256px height), the content is cropped, either side, there's also no way to scroll horizontally. Because this happens at 320px, it fails 1.4.10 reflow (A) and as there is no horizontal scrolling, it also fails 1.4.4 Resize Text (AA), because at some other viewports, it's not possible to zoom to 200%. It's actually the image that causes this issue, as it does not scale down with the reast of the UI.

##### How to find
Visual inspection, after setting the viewport size to 1280px width and zooming to 400% (or by using a 320px wide device) and then confirming content is cropped.

##### Solution
We solve this by replacing the image with actual text. If the image was something that warranted being an image, we could simply constrain its dimensions with CSS using `height: auto;` and `max-width: 100%;`, but in this case, the image has no place being here, so we just delete it.

#### Note

Some of you may have been tempted to fail the incredibly small text, in the disclaimer section, you'd be right in saying it's inaccessible to many, but it doesn't actually fail anything. This is where we tend to use a Weakness or Advisory to communicate to the devs and designers that this is problematic and some users will struggle to read it, whilst others may not be able to make it out at all.
          </div>
        </div>

<h3 class="accordion">About page answers</h3>
        <div class="accordion__panel">
          <div>
            #### Incorrect alt text for Brad and Chad

The alt text is mixed up for both Brad and Chad, or the images are. We don't really have any way of knowing for sure which one is actually Brad and which is Chad. What we do know is that in the container about Brad, the image has an alt attribute with a value of "Chad", so something is wrong, Either the image is wrong or the `alt` is, in which case it fails 1.1.1 Non-text Content (A) or could it be that the image and alt are actually correct but the whole thing is just in the wrong container? If that were the case, it wouldn't "technically" fail 1.1.1, as the image and `alt` would be correct, so what would it fail? I'd fail it on 1.1.1 regardless, but I would say I do not know who is who, so to me as an auditor, the `alt` and/or the image is wrong. If both are wrong, then 1.3.2 Meaningful Sequence (A) would apply, as visually, we have a distinct container for each "bro", their names are in the containers and a bit about them, so if we have an image of Chad (with correct `alt`) in Brad's container, then sequentially, it doesn't belong there. I honestly wouldn't go to that effort of justifying why it would fail 1.3.2, as in all probability, the image would be correct, but the `alt` would be wrong, so 1.1.1 would almost certainly be the correct call.

#### How to find

As these have alt text, visual inspection of the code or listening with a screen reader would be my usual options. You could display all alt text with the Web Developer extension. Each of these only work because there is `alt`, if there was a decorative image of Brad and one of Chad, only mixed up, how would we know, unless we had previously seen them?

##### Solution

It was just incorrect `alt`, so I swapped the `alt` values around. How do I know? Well, I had to email Brad for clarification, sometimes it's easier to ask than to go down rabbit holes.

#### The heading in each container has inadequate contrast

We have again encountered the orange that fails colour contrast every time we encounter it. Each "bros" name appears in that orange colour and is text of a "large" size, so must have a minimum contrast of 3:1.

##### How to find

Another instance of Color Contrast Analyser or similar for this

##### Solution

A darker colour is required, I just increased my variable's value to get "compliant" contrast.

#### The dialog does not trap focus

It's the same dialog that has been used on other pages, I know that it would be pretty rare for it to be a non-modal dialog on one page and modal on most or all of the others. Eventually your state of surprise is replaced by internal screams and audible sighs, as in reality, this would not even feature in the top billion oddest accessibility issues. As focus isn't trapped here, this fails SC 2.4.3 Focus Order (A), as a user can tab out of the dialog and their focus becomes lost under the the blurred dialog backdrop.

##### How to find

Manual testing by pressing <kbd>Tab</kbd> to advance focus through the entirety of each page. I tend to do this with keyboard alone, first and then do it with a screen reader, closer to the end of my testing, and I do so on every page I test.

##### Solution

In layman's terms the solution is to simply trap focus within and make this dialog modal. As I was the one responsible for this monstrosity, I simply used the inbuilt JS method `showModal()`, which automatically makes the HTML `<dialog>` element a modal.

#### Closing dialog doesn't return focus to invoking element

Another issue with that pesky dialog. This time closing it with a keyboard does not send focus back to the button that opened it, which is a failure of SC 2.4.3 Focus Order (A). Again, this is something that impacts keyboard and screen reader users, as in a typical site with many interactive elements, it may take a lot of effort to get back to where they wanted their focus to be, now they would have to <kbd>Tab</kbd> back to where they were, I'm sure the majority of us have been annoyed when we landed on a snake, whilst playing Snakes and Ladders? It's no fun going back to the beginning, when the aim is progression.

##### How to find

Manual testing by closing disclosure widgets with a keyboard and then determinig where focus moves to. It's not always clear where focus has gone to, as if it is placed on the body element, it's unlikely a focus indicator would be present. A nifty little method is setting a Watch Target in Chrome's DevTools. To do this, open up the DevTools, click the Console tab and there is an eye icon, it's accessible name is "Create live expression". An input then appears in the panel and has the AccName "Expression", simply type or paste the following code snippet into that input `document.activeElement`. Now, each time you have the console open and you Tab around a page, that value will tell you which element has focus, which I find useful for those times it's not obvious where it is.

##### Solution

Solving this depends on how the dialog was implemented, if it is the HTML `<dialog>` element, then what has happened is somebody has intentionally or accidentally broken the default behaviour, as that stuff comes for free. If it was a hand rolled dialog, then they have forgot to send focus back to the trigger button. Ours is a native `<dialog>` and I broke that behaviour on purpose, so I just removed the JS that butchered it and focus now handles as expected.

#### Dialog close button lacks AccName

There are two close buttons on the dialog, one at the top and the other at the bottom, the top one lacks an accessible name, on this page, meh. This of course fails SC 4.1.2 Name, Role, Value (A) as all user interface components must have an accessible name, as it tends to provide a nice clue to screen reader users about what the thing does. It also benefits voice input users, in that those users can instruct their software to "Click, \[name of button]", as opposed to forcing them to faff around with grids and numbers, etc. This is less of an issue for voice users, here, as there are two buttons that serve the same purpose, which would both have the same AccName. A screen reader user may well be confused about what that button could do and if they were to chance it, it would close, and that could well be not what they wanted. 

##### How to find

I have previously discussed the tools I use that are available in the console or indeed using a screen reader. Those are great ways of catching these things. In this instance, Axe can help us out, the reason I want to discuss this is because this element is in a dialog. When the dialog is hidden, it is properly hidden, it is not exposed to the accessibility tree, at all. So, the way Axe and others works is they take a snapshot of the page in its current state only. If any widgets are currently not exposed, then Axe does not snoop inside their code. I did mention this in my intro, but as this is the first time I can demonstrate it, I thought we'd go over that, again. So, for comparison's sake, scan the page with the dialog closed, then open the dialog and scan the page again. On this occasion, we have an issue that was not present before we opened the dialog. this same logic really does apply to any changes on the page. Axe, etc will find issues with things that are only visually hidden, but not programmatically hidden. As an example, if we just nudged our  dialog off the screen, shrank it down and called it good, the tools would find any issues within, as `hidden` (HTML attribute), `visibility: visible;` `aria-hidden="true"` or `display: none;` were not used.

##### Solution

As this is an icon button (no text), we simply add the text "Close" to a `visually-hidden` node, I'd actually left that node in, but empty and I did so on purpose.

#### Dialog close button activates on down event

This one can be hard to find and as far as I know can only be found by manual methods, no tool I know of will find this. So when we click the bottom Close button, as soon as the `mousedown` event fires, the dialog closes and that should only happen on the `mouseup` event. This fails SC 2.5.2 Pointer Cancellation (A). Why does this matter? Well users that have motility issues could click it by accident and giving them an escape hatch of pulling the cursor away from the control allows them to cancel the activation of that control. Users with cognitive disabilities may suddenly remember they need to do one more thing before pressing the button, moving the cursor away from the control before releasing the mouse button would ordinarily allow them to do that.

##### How to find

This one would be exceptionally difficult or cumbersome to test without using a pointing device and having the ability to click and then move the pointer away from the underlying target interactive element that said, it's not impossible. What I do, is find `clicky things`, I then click them in my normal way, but keep the mouse button depressed and move away before releasing the mouse button. If this works, then there is no issue, as clicking the target control by using only the down event didn't actiavate the control. If the event fired before you had chance to start moving the cursor away, then it was the down event that fired it - not good.

To test this without the ability of using a pointing device, Firefox is pretty handy. If you can locate all interactive controls in Firefox's DevTools, then you will be able to locate the element's "Event" badge, in the HTML, this will tell you which events are tied to that control. if there is a `mousedown` event, then it's a failure, `mouseup` and `click` would be fine. There is obviously more nuance, as there are many events in JS and some others would be OK, whereas others would not It is keyboard operable, I used <kbd>Cmd</kbd>, <kbd>Opt</kbd> and <kbd>C</kbd> to open the DevTools, I then had to traverse the whole page to find that element using arrow keys, once I did, I could <kbd>Tab</kbd> to the "Event" button. I can use a keyboard, to an extent, but I'm by no means a power user, I do not know every single shortcut, hopefully there is a way to look at the code that opens it up on the exact element you were looking at? I couldn't find a way, but I did not Google too deeply. If you are using Windows the the shortcut is <kbd>Ctrl</kbd>, <kbd>Shift</kbd> and <kbd>C</kbd>, but again, hopefully there's an easier way.

##### Solution

This is another instance of me breaking something by using less "conventional" code. For a button when we target it with JS, it's much more practical to use the `click` event, as this handles mouse clicks on the up event and also the correct keyboard presses, typically <kbd>Enter</kbd> and <kbd>Space</kbd> for `<button>` elements. I used `mousedown` on the broken page, when elsewhere I used the `click` event. To fix it, I simply used the `click` event across all pages
          </div>
        </div>

<h3 class="accordion">Contact page answers</h3>
        <div class="accordion__panel">
          <div>
            #### Skip link does not bypass repeated content

Did you notice the Skip Link is not functioning as it is supposed to, here? It advances focus to the first link in the navigation, which is of course naff. So, in this instance, a user has to press two keys to get to the first link, whereas if the Skip link weren't present, it would only take one keypress, so this Skip Link actually creates more effort for our users. That's kind of moot, anyway, as the repeated block of links cannot be skipped, so this fails 2.4.1 Bypass Blocks (A).

##### How to find

Test the Skip Link does what it is supposed to do, on each page. Sometimes the Skip Link's functionality remains unchanged, but on a different page the authors may have used a different `id` on the target element or it may not exist on that specific page. So, just to be sure, click the Skip Link on each page that has repeated content that should be skippable and if something is broken and the Skip Link seemingly does not function as intended, then to investigate the issue, check the Skip Link's `href` value and then find a corresponding element id. If that corresponding id does not exist or it appears before the block of repeated content, then you can explain why it fails on this page.

##### Solution

Like on the other pages we have looked at, the solution is simply direct the Skip Link's `href` to be the value of the main container's id, which of course will bypass all of the stuff in the header and actually save our users from having to tab through repeated elements.

#### Fields lack autocomplete values

None of the fields that collect personal information have an autocomplete attribute with a vaiid value. Currently this is the only way of meeting this SC, so if a form item that collects personal info about the user and has a specified `autocomplete` value in the [Input purposes for user interface components](https://www.w3.org/TR/WCAG22/#input-purposes) section, it will require an `autocomplete` attribute with its corresponding value. lack of the autocomplete attribute and valid value fails 1.3.5 Identify Input Purpose (AA). The fields are, as follows:

* First name
* Last name
* Phone
* Email
* Your business name
* Country of residence

##### How to find

Inspecting the code is how I find this one, I'm unsure of any other reliable way, In the DevTools, there is an "Issues" button, that very button in this case indicates there are 11 issues. Three of those issues are related to form fields with missing autocomplete attributes, but we have six missing attributes. There are other things wrong, so that may influence how the browser knows which fields are issues, but in reality, there is often multiple things wrong, so this is isn't as reliable as code reviewing each input.

##### Solution

Just add the following `autocomplete` name/value pairs to their corresponding inputs:

* First name: `autocomplete="given-name"`
* Last name: `autocomplete="family-name"`
* Phone: `autocomplete="tel"`
* Email: `autocomplete="email"`
* Your business name: `autocomplete="organization"`
* Country of residence: `autocomplete="country-name"`

#### Checkbox not keyboard accessible

The final form field on the page is the confirmation checkbox, which is a required field, it is not possible to check the field using a keyboard, which fails 2.1.1 Keyboard (A). Inspecting the code, the problem is quite clear, the dev for this site recreated the wheel and did so badly, as they have created. a checkbox from a `<span>` element and not implemented the correct events.

##### How to find

Manual testing with keyboard or another device that uses the keyboard API, such as switches, sip and puff devices, etc

##### Solution

The correct solution is to obviously use the proper HTML element, there is no reason to be creating checkboxes from scratch as that obviously results in issues like this one. What I have done here is certainly not what I would recommend, I have just fixed the broken wheel I reinvented. I'm not going to go into that, as I only did it as it saved me a little effort whilst building the site and writing this companion guide. Just use HTML, though, that's what it's there for and it's much easier.

#### Focussing on First name field causes change of context

If you filled in the "Net worth" field and then pressed <kbd>Tab</kbd> to advance focus, when focus arrived on the adjacent field (First name), you may have noticed something unexpected happened? I trigger a change of content that ultimately only fires if the "Net worth" field has a value of less than 2,000,000, because our pretentious tech bros are choosy over who they work for and they wouldn't want to wast their time working for most of us as we're not rich enough.

What happens is a modal fires (other things happen, too) and focus is hijacked and ultimately sent to the `<body>` element. This fails 3.2.1 On Focus (A), as hijacking focus and moving it elsewhere is a change of context.

We could write the other issues with this awful pattern, but we're not going to, I do often write up multiple failures for a single thing, so in addition to 3.2.1 I would also write up:

* 4.1.3 Status Messages (AA) as when the modal appears it is not announced
* 2.2.1 Timing Adjustable (A) as there is a limit on reading the contents of the modal, it appears only briefly and there is no way to extend the duration it appears for, or indeed make it persist until a user reads it and then manually closes it
* I would also mention how disabling the entirety of the form on a focus event is unpredictable and unexpected behaviour.

##### How to find

This is perhaps a little unfair, as none of us would enter accurate details in that field, so as auditors some of you may do similar to me, which is a random finger dance on my keyboard's numberpad and could easily enter a value above 2,000,000, but we could just as easily have entered something less. This could be hard to find, in that nobody expects an auditor to enter a gazillion different values in a form field to determine whether one value causes unexpected behaviour. Let's not get too hung up on the value that is required to avoid this monstrosity, it's more about the behaviour, hijacking focus in a completely unexpected way can be found by general keyboard testing, in the case of form inputs, the focus event actually fires on mouse clicks, too, so generally speaking this would be be picked up by just interacting with a page using various input modalities.

##### Solution

Burn it with fire? Well, firstly the modal and disabling the remaining form elements has to go. There could be several recommendations we could make, here:

* Form validation, at the end of the form, when a user submits, then tell them they are too poor to be considered by these cretins, although preventing errors is much a better strategy
* Replace the input with something such as a `<select>`, `checkbox` or `radio` and then provide some form of inline validation
* Just tell folk that at this moment in time they can only takes applications for projects from rich folk

What I actually do is simply remove the modal and the functionality that disables the remaining form components. That will become clearer, later.

#### Required fields are not presented to a user visually

Each of the fields is required, but there is no indication of that, that is presented to a user in text. The information is available programmatically and is read out by screen readers due to usage of the `required` attribute or `aria-required` in the case of the faux checkbox. Given that screen reader users will know the fields are required, and given that this could be problematic for users with other non-visual disabilities, it's something we'd write up, right? 

Now, there has been some discussions on WCAG's GitHub for this one, with the debate centered around does it fail 3.3.2 Labels or Instructions (A), 2.4.6 Headings and Labels (AA) or is it a failure at all. As is often the case on the WCAG discussions, folk have differing opinions and that often results in me going down a rabbit hole.

The only normative wording on 3.3.2 is "Labels or instructions are provided when content requires user input.", which as far as normative texts go, is quite light on explicit details. There are certainly enough clues in the non-normative text to indicate that some text, somewhere would be necessary to inform users of required fields where it is "ambiguous". in our form, it is ambiguous, how would anybody know whether a field is required or optional without an instruction? It's worth touching upon "ambiguous", here, as not all forms would require some form of text instruction. In the GitHub discussions, there were good points made by Patrick Lauke in that there are some situations in which the instructional text would not be required, such as a login form. A login form is not ambiguous, as they are typically just two fields, both of which are required to login, as an example my email or username is me saying who I am, my password is me proving it. It's a given those two fields are both required, that's how it works and that is convention. So do not record this where it's clear all fields are required and there is no text stating that. Do record this where it could go either way, like on tthe form we are looking at.

##### How to find

Firstly establish if there is any instructional text, this could be a sentence at the top of the form that says "All fields are required" or it could be the significantly better "(required)" appended to the label, or indeed, anything in between. If there is an absence of instruction and it is ambiguous (a regular form) which (if any) fields are required and which (if any) are optional the we should explore further.

My first technique is to attempt to submit a "clean" form (if the submit button is present and not disabled", this will often, but not always trigger some form of validation errors, be they native HTML error messages or custom messages. This will typically inform me which fields are required.

I then search further by looking at the DOM and searching for the existence of `required` or `aria-required`, although, never rely just on this, one of these should be used, but in reality any attribute could be used for validation.

I will then add some made up input to only the fields that were identified as required after my empty submission and hope for a successful submission.

If any other fields require a particular format and that is not explained in text, then I will also take note of those.

If it is one of those forms that does not allow you to submit until the super secret validation enigma has been solved, and there are no required or aria-required attributes on the fields, then iI just write it up as a whole and state I do not know which fields are required. I ask for clarity on which fields are required and which are optional and I state that at a minimum, I need to have at least a solitary form level instruction to satisfy this. Remember, this SC is only concerned with the presence of that instruction, it does not care if it is programmatically associated or otherwise accessible, that is mostly a 1.3.1 issue,

##### Solution

In an ideal world "(required)" would be added to each required field on a form where some are required and others optional. Adding "(optional)" to optional fields in addition to "(required)" is sometimes recommended, I'm not persoanlly sure how much better that makes things for users, i do not know if it is better to just specify which are optional, which are required or both, I feel like just saying "(required)" on only the required fields is explicit enough, in that if it isn't present on a field, then it's clearly not required.

In my opinion, a better strategy is just not to have optional fields, if the organisation do not legitimately need that data, then why ask for it at all?

In our example, every field is required, so I could forsee a debate with a designer they say to me "it adds too much visual clutter, dude". and, I have to say I can at least understand that point, but only if every single field is required.

So, if every single field is required, I would deem the SC to be met if there was some supplementary text at the beginning of the form that said "All fields are required" (or words to that effect). As each field at least uses `required` or `aria-required` then we know that a screen reader user will hear that info regardless, so if they just tabbed into the form, as opposed to using their virtual cursor (in reading/browse mode), then they would still hear that information from each field. We could add an `aria-describedby` on the form that points to the supplementary instruction, but given `required` and `aria-required` are announced, anyway, this seems like it would add additional noise for no good reason. It is of course best practice to place static text before the first interactive element in a form, as most screen readers switch to Forms Mode and many users would likely miss text between form fields.

We're just going to keep it super simple, here, I don't believe we need to do anything fancy, as we only need to visually present a short instruction, we already have screen reader users covered. I have just simply created a heading 3, with the text "All fields are required" and this appears just before the first field in the form.

Taking note of required fields will come in handy, later.

#### Form fields lack accessible name

Several of the form fields do not have a programmtically determinible AccName, they all have a visible label, however, that label is just adjacent text, not programmatically related, the only two fields that do have AccNames are First name and the faux checkbox. Inspecting the code we may have found there are adjacent label elements for each, which is a start, albeit a half-hearted start as a label can either be implicit (its HTML tags surround the field) or explicit (it has a valid `for=""` attribute, where the value is the ID of the associated input) and these are neither. Whilst most users accessing with sight will unlikely encounter a problem, blind/low vision screen reader users and also voice input users will encounter problems as the name will not be announced or commanding the software to click a field won't actually do anything. this fails 4.1.2 Name, Role, Value (A).

Why is the First name field different, you may ask? Well, what I did there was quite convuluted, but enough to provide the AccName to the field. I added `aria-labelledby=""` with a value that matches the ID of the field's sibling label. This techically has exactly the same effect as using the `for=""` attribute on the actual `<label>`, however, it's all kinds of gross. I only did this to show how it is not a failure, but it is very unconventional. If using inputs and labels, just using them properly will always be the best strategy. 

##### How to find

Axe finds these issues with ease, as will other semi-automated tools. These issues could be picked up via code inspection, the Element Selector, the DevTools accessibility tree or indeed a screen reader. In the DevTools there are also red squiqqly underlines under labels that lack an associated input, however, this isn't entirely accurate, as one does have an accessible name, I just did it completely back to front. Also, when we use the toggle to fix the site, those red squiggles remain so are no longer providing any useful information.

##### Solution

Nice and easy fix for this, by simply following the basic instructions of HTML labels, we'll just add a `for=""` attrubute that references the ID of the corresponding field. I will actually do that for each of them, including the monstrosity of the input that references the ID of a label element, just because we're fixing stuff close by, so we may as well hide all evidence of this heinous crime, too.

#### Input errors rely upon colour alone

When input fields are in error the focus otline of the fields does turn red (`#cd0000`) from the non-error focus indicators which are initially orange (`#3D5A80`) and this represents a change in contrast of just 1.21:1, this fails 1.4.1 Use of Color (A). Orange and red are of course very similar, I don't think I would necessarily notice this subtle difference, unless I was really paying attention (unlikely), but of course, this requirement doesn't exist for me, it exists for people with visual disabilities 

##### How to find

I typically just attempt submission of an empty form, if there is no feedback presented with text, I will then look for icons and then, ultimately changes in colour and I will detrmine whether that colour meets 3:1 against from its previous colour. This is only focused on colour, though, just getting that colour to pass will not be sufficient to pass other success criteria.

As a side note, I would separately check the contrast of icons and borders, etc, to ensure they met 1.4.11 Non-text Contrast (AA), but we've just found a change of colour here, so 1.4.3 is applicable.

##### Solution

There is absolutely no problem using colour to indicate validation errors, as long as the following are true:

* Other success criteria relating to input validation are met (more on these soon)
* If an element changes colour in some way, to inform a user of something, like red borders or focus rings, for validation errors, etc, then that colour must have at least a 3:1 contrast against the previous colour (a change of colour alone will never be suffice for inputs, though).

I'm not going to make a change, here, it fails on its own, but later it won't be relevant.

#### Input errors are not presented to a user in text

In the previous issue I stated that colour alone will never be enough to pass, that is because error messages must be presented to a user in text, if they are not, then it will fail 3.3.1 Error Identification (A). This SC doesn't require that error messages are descriptive, just that they are present. As an example, providing some text that says "This field is not valid" is sufficient to pass this SC, it doesn't require that the reason for it being invalid is clearly described and most crucially, it doesn't require a suggestion of how to resolve the issue.

##### How to find

This is a case of taking notes of required fields when we earlier determined which fields must have an instruction present. Some forms are massive and dynamic, it may not always be possible to even find every single field, as some answers may dynamically change/add/remove further questions and without knowing each and every possible answer that triggers new questions, etc, we could be testing the same form for eternity. I will typically find every input I can, but then make note that my suggestions and more crucially, the failure apply to all fields that have any kind of validation constraints, etc. Some forms can send you down a path of no return, they can branch out in multiple different paths, so just be aware of this, as when forms are dynamic, it may be hard to find every single input for an unspecified number of paths.

##### Solution

Tell a user that the fields that do not meet validity are in error, carry on reading, as the next issue does the bulk of the heavy lifting for this.

#### Suggestions for input errors are not provided to a user

Suggestions are known by the system for form validation, as in this case and most others, the rules for validation are set by the system. So, when an error suggestion is known (or doesn't compromise security), then that suggestion must be presented to a user in text. As this does not happen here, it fails 3.3.3 Error Suggestion (AA), which builds upon the aforementioned 3.3.1.

##### How to find

Some errors are self-explanatory, as in "Name is required" doesn't need to explicitly state "Type your name", but where a field contains something in a particular format or the input data does not meet some other form of validation constraint (think emails, strong poasswords, phone numbers, account numbers, etc), then the system will need to be more explicit than "This field is invalid", because, OK, why is it invalid? would be what a user wants to know.

Folk with cognitive issues may require something that offers a little more clarity, it's all fine and well saying "Sort code is invalid", but tell users why, is it because they included hyphens or omitted them, tell them how to fix it, so they can move on.

##### Solution

I find this one to be a two birds, one stone solution, by meeting this one, we automatically meet the previous 3.3.1 issue, as in order to suggest a fix, it's clear the field is in error, as that is why the suggestion is there, right?

I haven't created a fully functional form, however, I have popped a couple of example validations in, for email and phone, which have unique messages which informs a user of their required format. Just a note, I didn't check international phone number standards, so my very basic requirement is just set on length (min 6 characters), must be a number and can include hyphens. That's it, nothing more.

#### Error states are not programmatically determinible (Side note)

If a field does not have an association to error text or an error state, then how would a blind user know the field was problematic? They wouldn't be able to see the subtle change in colour we used, whereas some sighted users may be able to spot that change. As the majority of screen reader users would be in Forms Mode, the unassociated text could be missed.

We didn't actually fail this one, as there were no error messages to associate to invalid fields. I thought I'd throw this in, as it's important that we associate error text with the field in error, using `aria-describedby` with a valid ID ref to the error text, we place that property on the input.
If we just provided a block of errors at the top of the form, then I'd expect to find `aria-invalid` present on each error field, as it does offer some indication of the field's error, but it cannot alone explain what the issue is.
If the inputs aren't somehow associated to the error messages, this would fail 1.3.1 Info and Relationships (A)


##### How to find

Code inspection and browser tools or pop on a screen reader, advance focus to each field that is in error and listen (or read the speech viewer) and determine whether the feedback informs you that the field is in error. Programmatic references are pretty much always exposed by screen readers, so users can make sense of things that are otherwise conveyed in a visual manner, so testing with a screen reader can pick up the majority of those issues, if, and only if browsers, screen reader creators and operating systems support the referencing method used. It is, in my experience more accurate to use the DevTools and review the code or the accessibility tree, etc, as one example being, `aria-controls` is a programmatic reference, but screen reader support is extremely limited for that property. That doesn't matter, here, as that's not the property we'd be looking for. Properties that we would be looking for would be `aria-labelledby` with a valid IDRef to the error text (and the input's AccName), `aria-describedby`, with a valid IDRef to the error text or `aria-invalid` present on the input, as a few of the most common properties. Sometimes the error text will actually be part of the `<label>` element, in which case, no ARIA is needed.

##### Solution

When I introduced the error messages, I added them below the label and used `aria-describedby` to reference the error text, that property is on the related input. I also added `aria-invalid`, as in some screen readers it may require pressing an extra key to hear the description. The field is in error and error is a state, so a `aria-invalid` is the only way to meet the value part of 4.1.2 Name, Role, Value (A).

#### Cannot uncheck financial commitment

I feel I had to stretch "Financial commitment" a little, here, as it's just pretend and not actually a financial commitment, so for the purposes of this guide, I had to fudge a pretend commitment. Perhaps because it is not actually a financial commitment this SC doesn't technically apply, here? Obviously I'm not going to make a legally binding commitment to fleece readers out of their money, so we just have to pretend it's legally binding and that is enough for this example. In essence, if some form of legal, financial or data input is required, users have the option to modify, edit or confirm. Our system makes that decision for our users and there is no way to uncheck the field on the broken site, so this fails 3.3.4 Error Prevention (Legal, Financial, Data) (AA). I know this example is a bit woolly, but I wanted to create a failure for this and this was the best I could come up with.

##### How to find

This is not something a tool will help with, this is something we can only find by going through forms and checking that we can somehow edit, modify or delete that data. In our case, the checkbox is checked, it cannot be unchecked and there is some wording that attempts to make a financial commitment (It's just pretend, I promise). As we cannot cancel that, then we write that up. Even things like not being able to edit an address or name would fall foul of this SC, as for example, we could buy something and get the address wrong and before you know it your item is in the next town over or something. Anything where the data is important, such as your details that are held for a specific purpose (usually transactional), anything that is legally binding and anything that enters a user into a financial commitment will apply here.

##### Solution

I find as an accessibility specialist that, in many cases I do not agree with certain bits of copy on some sites, like this one (yes, I made it up, but mostly for fun), and if I were testing this, with no former knowledge, I would be thinking "You can't say that", but, we have to stay in our lanes. We cannot really go telling site owners to not be crappy people, professionally, we cannot judge their content, sure, we can think whatever we want, but we're just there to test accessibility issues and that is it.

Given that is how it is, I have left the awful "contract" commitment stuff in, I have just made the checkbox actually work as its supposed to and I have added a Disagree button, alongside the Submit button. That does satisfy the requirement (if we pretend it actually counted), in that now we can just nope out of the "commitment". We can leave the dodgy wording to be picked up by some other regulatory body.

#### Form success dialog auto closes after brief period of time

A success dialog appears after a successful submission, although it's only for the briefest of times (1.7 seconds), which isn't long enough to actually read the content. It is a timed element, I made it only appear briefly, to demonstrate how problematic this can be. There are other issues with it, but we're just focusing on the timing and as there is no mechanism to extend, turn off or adjust the time limit and no exceptions are present, so this fails 2.2.1 Timing Adjustable (A).

##### How to Find

These are things that are typically discovered whilst testing manually. I often find session timeouts when I return to my desk after lunch, or leave my laptop on, overnight. For elements that appear and disappear, it's typically as a direct result of a user action, so filling in a form or changing a setting, etc. There are of course others elements that do not require user interaction, such as toast messages, other notifications, and slide shows or carousels where there is no manual controls, etc.

##### Solution

I have just turned this into a proper modal, focus moves to the modal and a user must close it, manually. I opted for that as we already had a dialog. Inreality, it doesn't really need to be a dialog, it could have just been some text on the page, but either way, at least it is readable, now.

#### Form success not announced

That dialog for the success message does not announce its presence, also, there is no audible feedback at all for completing the form, so a screen reader user may be wondering if their submission was successful or not. This fails 4.1.3 Status Messages (AA).

##### How to find

Wherever some form of notification or message appears, as a result of some change in the system, be that as a result of a user action or some other form of important information, then that should in most cases be announced. There are extensions and I think there was a bookmarklet that monitors or detects ARIA live regions, but it's much more relaible to use a screen reader.

There is some nuance, here (isn't there always?), as auditors, we have to take a pragmattic approach. Let's take eBay, as an example, if we were bidding in the last moments of an auction, there would be an active timer on the page, every second that passed would be reflected by the timer. It's a change, it's important, however, it's not important enough to yell out every second to a screen reader user, as that would undoubtedly be annoying. The same could be said for some ticker style things (although, there should be a way to pause, stop or hide those), if the content is just repeating for eternity, then nobody wants to be constantly interrupted by "Slide 1, blah, blah, blah", "Slide 2, blah, blah, blah" ad infinitum.
          </div>
        </div>

<h3 class="accordion">Testimonials page answers</h3>
        <div class="accordion__panel">
          <div>
            #### What is that noise?

If you popped a screen reader on, you would undobtedly have been overwhelmed by the review cards, automated carousel thing, as it yells each new card at us, for infinity. This would be an awful experience for any screen reader user and it will make the page unusable, as it will interupt their ability to read anything else. Is this a sympom of another issue, kind of, yes, but it is an entirely different issue to a screen reader user. What I did, which as developers should seldom do (without good reason) is use `aria-live="assertive"` and I made the entire carousel a live region shouting out all updates. I knew what I was doing when I created it, in that I intentionally made the slides appear for a very brief time, knowing full well a screen reader would not really have chance to read out an entire slide before the next one rudely interrupted. Sure, screen reader users typically have the speech rate set very high, but, to the best of my knowledge, that's for scanning content, as opposed to consuming it? (just an assumption based upon the few screen reader users I have met and a couple of others I have watched online).

This does happen and I find it a curious issue, in that "technically" if the page content changes and it isn't announced to a screen reader user, that fails 4.1.3 Status Messages (AA). It does require the content to be important, on a testimonials page I'd say a testimonial is important, wouldn't you? So, we are doing what the SC requires us to do, we are announcing changes in content, but, in doing so, we are making things worse, much worse.

Is it merely a symptom of 2.2.2 Pause, Stop, Hide (A)? In this instance, I'd agree, solving the underlying issue would solve this problem, too. But, what about when devs get a little too generous with their ARIA and start putting it on on the `<main>` container, or what if it is a site that regularly updates, such as news, social media, currency exchanges, etc? Looking at the failures of 4.1.3, there is a "future link" which in essence means something the folks at WCAG plan to do and are likely actively working on, but they need to agree on the wording or something. Many of the contributors volunteer in their own time, some are full time employees and others are part of it because ther company wants a say in the standard. I'm not for one moment implying that there might be a minority of folks that object to things as they put their employer's interests first, but, maybe it does make it a little more difficult to get unanimous agreement on some things? I read the GitHub stuff quite regularly and have seen many a debate and not every angle appears to be what I would interpret as in the best interests of disabled folks. I don't know why, but writing standards likely comes with internal politics. Anyway, that future link says "Using `role="alert"` or `aria-live="assertive"` on content which is not important and time-sensitive (future link)". I interpret that as ARIA alert abuse, they just haven't got around to finalising the actual thing. It's there though, so that's enough for me. So, I do fail this on 4.1.3 Status Messages (AA), but also with a nod to 2.2.2 Pause, Stop, Hide (A), if it is a poorly implemented carousel, like this one.

Honestly, I'm not 100% certain I am right on this 2.2.2 is for visual stuff, there is 1.4.2 Audio Control (A), but that is for the website making sounds, which technically, it isn't, text is passed to the accessibility tree and the screen reader makes the sound. I've never had to defend failing a yappy site on this, and in most instances there is also something else wrong with the component that is yapping, so I sometimes group my issues, because "this thing fails all of these things, because" is sometimes a useful technique, at least for me, anyway,

##### For screen reader users only

If you are a screen reader user, I apologise for this, I just wanted to demonstrate how truly awful this is. Now, because all of that yelling will make the page unbearable, and testing anything else would likely be impossible or you would have to modify a setting in your screen reader to turn off `aria-live` updates. I'm not going to expect you to do that, as if I were a full time screen reader user and I switched that setting off, I'd likely forget to switch it back on and miss stuff on other sites.

Technically, what I am doing here makes previous failures pass, as I am providing a mechanism to at least stop the infinite yelling, but I've added this solely to not exclude screen reader users from participation and it should be ignored for the purposes of testing.

In order to toggle this nonsense off, ensure focus is on the Skip Link press <kbd>Shift</kbd>. Honestly, I didn't know the best way to provide an escape hatch, here, but I couldn't just do nothing, as it's obviously horrendous.

I also added this as the first issue on this page, as now you know how to turn it off and can continue.

##### How to find

A screen reader is the most robust method of finding this, if you switch one on and something constantly yells at you, and you have no control you're likely going to turn it off, but that's not an option for everybody. As I mentioned earlier, there are some extensions that can detect this, too.

##### Solution

I don't want to go to deeply into a solution, just yet, but obviously having an auto-updating carousel with aria-live is all kinds of bad. I'll just drop this link here, though: [Should I use a carousel?](<>).

#### Keyboard trap detected

Previously I tried to write this in order, but I had to implement an off ramp, here. The Accessibility link in the footer traps keyboard focus. In all fairness, it's quite rare a standard link would do this and I obviously had to make it do that. I tend to find these on discloure type widgets, sometimes folk attempt to logically trap focus in say a modal, which is to be expected, but they may forget to include the Close button in their focus trapping code or the close button may not be focusable as it isn't a `<button>` at all. Anyway, I have done it on a link, the effect is the same, my implementation is just a little less common, in any case, this fails 2.1.2 No Keyboard Trap (A).

##### For keyboard users only

As focus became stuck, I felt it only fair to give you a machanism that will allow you to escape the focus trap and gain a bit of freedom. Simply use accesskey and <kbd>8</kbd>. This will advance your focus to an otherwise hidden `<button>` which is also redundant, it won't do anything other than appear once you use the accesskey shortcut.

##### How to find

The only way you will reliably find this particular failure is by using a keyboard or an alternative input device that uses the keyboard API. Thorough testing with a keyboard, in both directions (forwards and backwards), opening and closing every discloure widget, interacting with every control and any interactive children they have using a combination of <kbd>Tab</kbd>, <kbd>Shift</kbd> and <kbd>Tab</kbd> or indeed arrow keys (up, down, left and right), as that is still "focus" and if in any case, there is absolutely no way to get out, by closing with a control (such as a `<button>,` close with <kbd>Esc</kbd> or move focus out using conventional or instructed keys such as <kbd>Tab</kbd>, or arrows, etc, then you have found a failure. Don't be tempted to click outside the element, as that's obviously not a sufficient technique, this is wholly about users of a keyboard and the users with alternative input devices that use the keyboard API, such as switches, sip and puff, voice and mouth sticks, etc

##### Solution

It's super easy for me to solve this one as I simply listened for presses of <kbd>Tab</kbd> and then added the `preventDefaultMethod()` in JS, so I just prevent that particular function from firing when the site is fixed. Out in the wild when you find this, it's unlikely to be as straightforward, it could be all manner of things causing the issue, the most likely suspect is something wrong with the site's JavaScript.



#### The page title does not describe topic or purpose

This is obviously the Testimonials page, which we reached by clicking a link that said "Testimonials" and perhaps unsurprisingly, the `<h1>` also says "Testimonials". The problem here is the page title, which is "Testing the range of my new CyberTruck | Brad's personal site". We can make a guess that Brad isn't great at copy and pasting, he's likely just copied a load of stuff from one site and not checked everything, especially the `<title>` tag. That erroneous title clearly does not drescribe the topic or purpose of the page, so this fails 2.4.2 Page Titled (A). If you don't use a screen reader and like my colleague Steve always have at least 363 browser tabs open, you'd likely be blissfully unaware of the issue, as you wouldn't see the title in the tab, as it would be too squished and just show the favicon placeholder (in our case). If, however, you used a screen reader, you may keep a tab open, for later, but then when you come to find that tab by cycling through your open tabs, you'd be confused, because what even is this, why do I have this open? If like me, you like to keep open tabs down to a minimum, so you can locate the ones you need, easier, you're not going to be helped by a completely inaccurate title, if you have a cognitive disability, this may cause confusion and delay things, which in some cases, could have consequences to the user. If you are a voice input user, you may not necessarily think to instruct your software to open something seemingly random.

#### How to find

Manual testing is key, here. We need to open the page, make a judgement call on what the topic or purpose is, by consuming the content and then check the page title. The page title can be accessed by checking the tab in the browser window, or locating the `<title>` tag, inside the page's `<head>` section, through the DevTools.

##### Solution

Nice and simple fix here, we simply just change the page title to "Testimonials - Problematica11y", we use that format as that is the format used on other pages, so a best practice would of course be consistency.

#### The stars for the customers review lack adequate contrast

This is really common, I can understand the "why" regarding the common failure, in that stars are ubiquitous for rating a place, product or service and I guess having star coloured as yellow represents a gold star. In any instance, these present information to the user and of course must meet the minimum 3:1 contrast requirement, they are currently 2.34:1, which fails 1.4.11 Non-text Contrast (AA).

##### How to find

Finding this relies heavily on visual inspection, as tools cannot really help with contrast, unless it is text, as not all icons, etc, are informative, so an automated tool would likely have to report every contrast sub 3:1 on a page, and the majority of those would be decorative elements.

I can perceive colour and see well enough to notice yellow on a page, against a lighter background and immediately know it will fail. I will then grab the colours of the item in question and its background and pop them into Color Contrast Analyser.

##### Solution

The simplest solution here, is adding a darker border to the stars. Ultimately, I have not made this look super neat, I've just added a `stroke: black;` and `stroke-width: 3px;` attributes to the `<svg>` elements. This of course has a strong contrast against both the background and the the stars. This allows us to keep our gold-like colour, as it is somewhat conventional to do that, but, hey, feel free to break convention and use darker colours for your stars.

#### The carousel infinitely transitions

Animations, videos that auto play and other blinking or moving content can cause users to be distracted, become nauseous or dizzy and perhaps highly frustrated. Any one of those aforementioned symptoms could prevent a user from focussing o the task at hand or indeed, make them physically ill. So when these moving elements have no mechanism to pause, stop or hide that movement/update and it lasts for more than five seconds, then we fail it against 2.2.2 Pause, Stop, Hide (A)

##### How to find

More often than not this will require visual inspection to identify moving, blinking or autoplaying content that lasts more than five seconds. You will undoubtedly find instances where it runs for 4.99 seconds, so the devs of that site don't have to create any functionality to pause, stop or hide it. You could just say you aren't sure how long the movement lasts and ask for clarification. Sometimes you may be able to find animations in CSS and other times it may be JS doing all the shenanigans.

##### Solution

We'll finally address this in the next issue. But typically a Play/Pause button will be sufficient and quite a universally understood control, if using conventional iconography or useful words.




#### The carousel's content cannot be read as there is not enough time

Well, this is awful, isn't it? An autoplaying carousel that doesn't give you enough time to read the slide at your own pace. We discussed this at the beginning of this section, as it was very shouty, which would have been a truly horrific experience for screen reader users, rendering the page all but unusable to them. This particular issue relates to providing users with adequate time to consume content, barely any of us (me included) would have enough time to read any of those slides, as each is only present for 1.6s, which is intentionally ridiculous. Many disabled users would be affected by this kind of carousel, some people simply need more time than others to consume content,

In essence, when the system (or the nasty folks that built it) restrict a user's time to consume information or complete a task (without an exceptionally good reason) and no mechanism exists to turn off, extend or adjust that time limit, as there isn't here, it fails 2.2.1 Timing Adjustable (A).

##### How to find

Look for something that is restricted by time, such as an application session, the speed in which slides play, animations, limits on answering questions (games would of course be an exception) and there isn't an obvious exception and if there isn't a mechanism to allow the user more time, then unless it is a game, auction, banking, financial services or other exceptions, then we write this up. 

Sometimes I write it up as the site doesn't obviously appear to be in the financial services sector and in the UK that's an exception for session time outs, but then I'm told it is. I do ask for proof, as some folk spend an eternity looking for loopholes to get out of doing stuff. Don't be afraid to write it up if you aren't sure if there is a regulatory body of some sorts that restricts session lengths after a period of inactivity. The worst that can happen is they say "well, actually..." and you then reply with, "I wasn't aware, do you have some evidence of that, so I can sign it off, please?" or something.



##### Solution

We solve multiple issues with the carousel by making it not a carousel. Sure, in the real world we're unlikely to have that kind of clout, I built this site, so in essence I have full control over everything. I chose not to use a carousel because we have four reviews. Is a carousel worth it for just four reviews? Nope. If we had a property sale site and there were 20, 30 or more images of the house, in all likelihood we're not going to have any luck convincing the site owners to not use a carousel. Carousels naturally get a lot of hate, because they are mostly rubbish, but in some situations a well made accessible carousel may actually be the right call, as it can declutter a page. If you're not interested in seeing 200 images from an event, you can al least skip by the carousel, I suppose. But, then of course, a bad carousel is absolutely never acceptable.
          </div>
        </div>

## Wrapping up

Well, that's the end of this exercise, which was hopefully helpful. We have taken an extremely inaccessible experience and made it accessible. Obviously there's a huge element of bias, here, in that I broke the site and I then decided how I was going to fix it, without "discussions" from anyone else. In reality, I tend to have more joy getting stakeholders to fix things when I tell them how to make their current UI accessible, than I do when I start saying "Does this really need to be...", but your mileage may vary.

I couldn't add every conceivable issue to this small site, because there are far too many UI elements, too much nuance and too many ways to fail something for me to have that the time to do that. But, that being said, this is just a brief introduction to some common issues, but I also introduce several sneaky and hard to find issues, as a way of demonstrating that we need to be very thorough.

Hopefully you learned something from this, we're currently in a state of Beta, so any errata would be greatly received.
