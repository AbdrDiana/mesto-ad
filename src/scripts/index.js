import { initialCards } from './cards.js';
import { createCardElement, deleteCard, likeCard } from './components/card.js';
import { openModalWindow, closeModalWindow, setCloseModalWindowEventListeners } from './components/modal.js';
import { enableValidation, clearValidation } from './components/validation.js';

const validationSettings = {
  formSelector: '.popup__form',
  inputSelector: '.popup__input',
  submitButtonSelector: '.popup__button',
  inactiveButtonClass: 'popup__button_disabled',
  inputErrorClass: 'popup__input_type_error',
  errorClass: 'popup__error_visible',
};
enableValidation(validationSettings);

const placesWrap = document.querySelector('.places__list');
const profilePopup = document.querySelector('.popup_type_edit');
const profileForm = profilePopup.querySelector('.popup__form');
const profileNameInput = profileForm.querySelector('.popup__input_type_name');
const profileDescriptionInput = profileForm.querySelector('.popup__input_type_description');
const cardPopup = document.querySelector('.popup_type_new-card');
const cardForm = cardPopup.querySelector('.popup__form');
const cardNameInput = cardForm.querySelector('.popup__input_type_card-name');
const cardLinkInput = cardForm.querySelector('.popup__input_type_url');
const avatarPopup = document.querySelector('.popup_type_edit-avatar');
const avatarForm = avatarPopup.querySelector('.popup__form');
const avatarInput = avatarForm.querySelector('.popup__input_type_avatar');
const imagePopup = document.querySelector('.popup_type_image');
const imageElement = imagePopup.querySelector('.popup__image');
const imageCaption = imagePopup.querySelector('.popup__caption');
const profileName = document.querySelector('.profile__title');
const profileDescription = document.querySelector('.profile__description');
const profileAvatar = document.querySelector('.profile__image');
const openProfileButton = document.querySelector('.profile__edit-button');
const openCardButton = document.querySelector('.profile__add-button');

const handlePreviewPicture = ({ name, link }) => {
  imageElement.src = link;
  imageElement.alt = name;
  imageCaption.textContent = name;
  openModalWindow(imagePopup);
};

const handleProfileFormSubmit = (evt) => {
  evt.preventDefault();
  profileName.textContent = profileNameInput.value;
  profileDescription.textContent = profileDescriptionInput.value;
  closeModalWindow(profilePopup);
};

const handleCardFormSubmit = (evt) => {
  evt.preventDefault();
  placesWrap.prepend(createCardElement(
    { name: cardNameInput.value, link: cardLinkInput.value },
    { onPreviewPicture: handlePreviewPicture, onLikeIcon: likeCard, onDeleteCard: deleteCard },
  ));
  cardForm.reset();
  clearValidation(cardForm, validationSettings);
  closeModalWindow(cardPopup);
};

const handleAvatarFormSubmit = (evt) => {
  evt.preventDefault();
  profileAvatar.style.backgroundImage = `url('${avatarInput.value}')`;
  avatarForm.reset();
  clearValidation(avatarForm, validationSettings);
  closeModalWindow(avatarPopup);
};

profileForm.addEventListener('submit', handleProfileFormSubmit);
cardForm.addEventListener('submit', handleCardFormSubmit);
avatarForm.addEventListener('submit', handleAvatarFormSubmit);

openProfileButton.addEventListener('click', () => {
  profileNameInput.value = profileName.textContent;
  profileDescriptionInput.value = profileDescription.textContent;
  clearValidation(profileForm, validationSettings);
  openModalWindow(profilePopup);
});

openCardButton.addEventListener('click', () => {
  cardForm.reset();
  clearValidation(cardForm, validationSettings);
  openModalWindow(cardPopup);
});

profileAvatar.addEventListener('click', () => {
  avatarForm.reset();
  clearValidation(avatarForm, validationSettings);
  openModalWindow(avatarPopup);
});

[profilePopup, cardPopup, avatarPopup].forEach((popup) => {
  popup.addEventListener('modal:close', () => {
    const formElement = popup.querySelector('.popup__form');
    formElement.reset();
    clearValidation(formElement, validationSettings);
  });
});

initialCards.forEach((cardData) => {
  placesWrap.append(createCardElement(cardData, {
    onPreviewPicture: handlePreviewPicture,
    onLikeIcon: likeCard,
    onDeleteCard: deleteCard,
  }));
});

document.querySelectorAll('.popup').forEach((popup) => {
  setCloseModalWindowEventListeners(popup);
});
