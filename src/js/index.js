(function () {

    function configureFontSizeChoosers() {
        const fontSizeChooserHolderName = document.querySelector('.text-field--holder-name .font-size-chooser');
        const fontSizeChooserJobPosition = document.querySelector('.text-field--job-position .font-size-chooser');

        const fontSizeChoosers = [fontSizeChooserHolderName, fontSizeChooserJobPosition];

        for (let i = 0; i < fontSizeChoosers.length; i++) {
            const fontSizeChooser = fontSizeChoosers[i];

            for (let fontSizeChooserButton of fontSizeChooser.children) {
                fontSizeChooserButton.addEventListener('click', (event) => {
                    for (let child of fontSizeChooser.children) {
                        child.classList.remove('font-size-chooser__button--checked');
                    }
                    event.currentTarget.classList.add('font-size-chooser__button--checked');
                });
            }
        }
    }

    function configureAlignChoosers() {
        const alignChooserHolderName = document.querySelector('.text-field--holder-name .align-chooser');
        const alignChooserJobPosition = document.querySelector('.text-field--job-position .align-chooser');

        const alignChoosers = [alignChooserHolderName, alignChooserJobPosition];

        for (let i = 0; i < alignChoosers.length; i++) {
            const alignChooser = alignChoosers[i];

            for (let alignChooserButton of alignChooser.children) {
                alignChooserButton.addEventListener('click', (event) => {
                    for (let child of alignChooser.children) {
                        child.classList.remove('align-chooser__button--checked');
                    }
                    event.currentTarget.classList.add('align-chooser__button--checked');
                });
            }
        }
    }

    function configureButtonAddExtraPhone() {
        const iconAddExtraPhone = document.querySelector('.button-add-extra-phone__icon');
        const buttonAddExtraPhone = document.querySelector('.button-add-extra-phone');

        const fieldExtraPhone = document.querySelector('.field-extra-phone');
        const iconRemoveExtraPhone = document.querySelector('.field-extra-phone__icon');
        const inputExtraPhone = document.querySelector('.field-extra-phone__input');

        const textPreviewExtraPhone = document.querySelector('.business-card-frame__secondary-text--extra-phone');

        iconAddExtraPhone.addEventListener('click', (event) => {
            buttonAddExtraPhone.classList.add('button-add-extra-phone--invisible');
            fieldExtraPhone.classList.remove('field-extra-phone--invisible');
            textPreviewExtraPhone.classList.add('business-card-frame__secondary-text--visible');
        });

        iconRemoveExtraPhone.addEventListener('click', (event) => {
            buttonAddExtraPhone.classList.remove('button-add-extra-phone--invisible');
            fieldExtraPhone.classList.add('field-extra-phone--invisible');
            textPreviewExtraPhone.textContent = '[Ваш телефон]';
            inputExtraPhone.value = '';
            textPreviewExtraPhone.classList.remove('business-card-frame__secondary-text--visible');
        });
    }

    function configureColorChoosers() {
        const colorChooserHolderName = document.querySelector('.text-field--holder-name .color-chooser');
        const colorChooserJobPosition = document.querySelector('.text-field--job-position .color-chooser');

        const colorChoosers = [colorChooserHolderName, colorChooserJobPosition];

        for (let i = 0; i < colorChoosers.length; i++) {
            const colorChooser = colorChoosers[i];
            for (let colorChooserButton of colorChooser.children) {
                if (!colorChooserButton.classList.contains('color-chooser__button--checked')) {
                    colorChooserButton.style.backgroundColor = colorChooserButton.dataset.color;
                }
                colorChooserButton.style.borderColor = colorChooserButton.dataset.color;

                colorChooserButton.addEventListener('click', (event) => {
                    for (let child of colorChooser.children) {
                        child.classList.remove('color-chooser__button--checked');
                        child.style.backgroundColor = child.dataset.color;
                    }
                    event.currentTarget.classList.add('color-chooser__button--checked');
                    event.currentTarget.style.backgroundColor = "#FFFFFF";
                });
            }
        }
    }

    function configureButtonConfirm() {
        const buttonConfirm = document.querySelector('.business-card-constructor__button-confirm');
        const inputCompany = document.querySelector('.text-field--company .text-field__input');
        const inputHolderName = document.querySelector('.text-field--holder-name .text-field__input');
        const inputJobPosition = document.querySelector('.text-field--job-position .text-field__input');
        const inputPhone = document.querySelector('.text-field--phone .text-field__input');
        const inputExtraPhone = document.querySelector('.field-extra-phone__input');
        const inputEmail = document.querySelector('.text-field--email .text-field__input');
        const inputAddress = document.querySelector('.text-field--address .text-field__input');

        const textPreviewCompany = document.querySelector('.business-card-frame__company-name');
        const textPreviewHolderName = document.querySelector('.business-card-frame__holder-name');
        const textPreviewJobPosition = document.querySelector('.business-card-frame__job-position');
        const textPreviewPhone = document.querySelector('.business-card-frame__secondary-text--phone');
        const textPreviewExtraPhone = document.querySelector('.business-card-frame__secondary-text--extra-phone');
        const textPreviewEmail = document.querySelector('.business-card-frame__secondary-text--email');
        const textPreviewAddress = document.querySelector('.business-card-frame__secondary-text--address');

        buttonConfirm.addEventListener('click', () => {
            textPreviewCompany.textContent = inputCompany.value.trim().length === 0 ? "[Ваша компания]" : inputCompany.value.trim();
            textPreviewHolderName.textContent = inputHolderName.value.trim().length === 0 ? "[Ваше ФИО]" : inputHolderName.value.trim();
            textPreviewJobPosition.textContent = inputJobPosition.value.trim().length === 0 ? "[Ваша должность]" : inputJobPosition.value.trim();
            textPreviewPhone.textContent = inputPhone.value.trim().length === 0 ? "[Ваш телефон]" : inputPhone.value.trim();
            textPreviewExtraPhone.textContent = inputExtraPhone.value.trim().length === 0 ? "[Ваш телефон]" : inputExtraPhone.value.trim();
            textPreviewEmail.textContent = inputEmail.value.trim().length === 0 ? "[Ваш email]" : inputEmail.value.trim();
            textPreviewAddress.textContent = inputAddress.value.trim().length === 0 ? "[Ваш адрес]" : inputAddress.value.trim();

            const colorChooserButtonHolderName = document.querySelector('.text-field--holder-name  .color-chooser__button--checked');
            textPreviewHolderName.style.color = colorChooserButtonHolderName.dataset.color;
            const colorChooserButtonJobPosition = document.querySelector('.text-field--job-position .color-chooser__button--checked');
            textPreviewJobPosition.style.color = colorChooserButtonJobPosition.dataset.color;

            const checkBoxShowEmail = document.querySelector('.text-field--email .text-field__checkbox');
            const checkBoxShowAddress = document.querySelector('.text-field--address .text-field__checkbox');
            if (checkBoxShowEmail.checked) {
                textPreviewEmail.classList.add('business-card-frame__secondary-text--visible');
            } else {
                textPreviewEmail.classList.remove('business-card-frame__secondary-text--visible');
            }
            if (checkBoxShowAddress.checked) {
                textPreviewAddress.classList.add('business-card-frame__secondary-text--visible');
            } else {
                textPreviewAddress.classList.remove('business-card-frame__secondary-text--visible');
            }

            const fontSizeChooserButtonHolderName = document.querySelector('.text-field--holder-name .font-size-chooser__button--checked');
            const fontSizeChooserButtonJobPosition = document.querySelector('.text-field--job-position .font-size-chooser__button--checked');
            textPreviewHolderName.style.fontSize = fontSizeChooserButtonHolderName.dataset.fontSize;
            textPreviewJobPosition.style.fontSize = fontSizeChooserButtonJobPosition.dataset.fontSize;

            const alignChooserButtonHolderName = document.querySelector('.text-field--holder-name .align-chooser__button--checked');
            const alignChooserButtonJobPosition = document.querySelector('.text-field--job-position .align-chooser__button--checked');
            textPreviewHolderName.style.textAlign = alignChooserButtonHolderName.dataset.align;
            textPreviewJobPosition.style.textAlign = alignChooserButtonJobPosition.dataset.align;
        });
    }

    configureFontSizeChoosers();
    configureAlignChoosers();
    configureButtonAddExtraPhone();
    configureColorChoosers();
    configureButtonConfirm();
})();
