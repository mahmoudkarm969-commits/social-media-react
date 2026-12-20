
export function calculateAge(dateOfBirth: string) {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
}

  export const timeAgo = (data: string) => {
        const seconds = Math.floor(
            (Date.now() - new Date(data).getTime()) / 1000
        );
        if (seconds < 60) return "just now"
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
        if (seconds < 86400) return `${Math.floor(seconds / 60)}h ago`
        if (seconds < 604800) return `${Math.floor(seconds / 60)}d ago`

        return new Date(data).toLocaleDateString();
    };