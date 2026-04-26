let validatedAge

const validateAge = (age) => (Number.isNaN(+age) || +age<= 0)

const validateName = function(name) {
  return !(name==="") && typeof name === "string"
}

function validateSubscription(subscription) {
  return (
  subscription === "free" ||
  subscription === "basic" ||
  subscription === "premium"
)
}

const getTimeOfDay = function(hour) {
   hour=+hour
  if (hour >= 5 && hour <= 11) {
    return "Утро";
  } else if (hour >= 12 && hour <= 17) {
    return "День";
  } else if (hour >= 18 && hour <= 21) {
    return "Вечер";
  } return (hour >= 22 || hour < 4) ? "Ночь" : "Ошибка";
}

const getAccessLevel = function(subscription) {
  let validatedValue = validateSubscription(subscription)
  if (validatedValue > 0) {
    if (subscription === "premium") {
    return "Полный доступ";
  } else if (subscription === "basic") {
    return "Ограниченный доступ";
  } else if (subscription === "free") {
    return "Доступ только к бесплатному контенту";
  }
  else {
    return "Ошибка"}
  }
}

const displayUserInfo = function(name, age, subscription, lastLogin) {
  let accessLevel = getAccessLevel(subscription)
  let timeOfDay = getTimeOfDay(lastLogin)
  validatedAge = validateAge(age)
  let validatedName = validateName(name)
  let lateTime
  if (lastLogin < 5 || lastLogin > 22) {
    lateTime = "Позднее время для входа."
  }
  let bonus = age % 10
  bonus += 5
  console.log(`Бонус: ${bonus}`)
  return `Привет, ${validatedName ? name : 'Ошибка'}! Вам ${!validatedAge ? age : 'Ошибка'} лет.
Сейчас ${timeOfDay}. Уровень доступа: ${accessLevel}. ${age < 18 ? "Вы несовершеннолетний пользователь." : ''}
${lateTime || ''}`

}

console.log(displayUserInfo('Костя', 14, "premium", 8))
