import apiClient from "./client";
import type {
  ApiPaginatedWrapper,
  PaginatedResponse,
  BackendUserProfileDto,
} from "@/lib/types/api.types";

export async function getAllProfiles(
  page = 1,
  size = 10
): Promise<PaginatedResponse<BackendUserProfileDto>> {
  const { data } = await apiClient.get<ApiPaginatedWrapper<BackendUserProfileDto>>(
    "/UserProfile",
    { params: { page, size } }
  );
  return data.data;
}

export async function getProfileById(
  id: string
): Promise<BackendUserProfileDto> {
  const { data } = await apiClient.get<BackendUserProfileDto>(
    `/UserProfile/${id}`
  );
  return data;
}

export async function getProfileByUserId(
  userId: string
): Promise<BackendUserProfileDto> {
  const { data } = await apiClient.get<BackendUserProfileDto>(
    `/UserProfile/user/${userId}`
  );
  return data;
}

export async function createProfile(body: {
  userId: string;
  name?: string;
  surname?: string;
  title?: string;
  bio?: string;
  location?: string;
  profileImage?: string;
  phoneNumber?: string;
  linkedInUrl?: string;
  gitHubUrl?: string;
  websiteUrl?: string;
}): Promise<BackendUserProfileDto> {
  const { data } = await apiClient.post<BackendUserProfileDto>(
    "/UserProfile",
    body
  );
  return data;
}

export async function updateProfile(
  id: string,
  body: {
    name?: string;
    surname?: string;
    title?: string;
    bio?: string;
    location?: string;
    profileImage?: string;
    phoneNumber?: string;
    linkedInUrl?: string;
    gitHubUrl?: string;
    websiteUrl?: string;
  }
): Promise<BackendUserProfileDto> {
  const { data } = await apiClient.put<BackendUserProfileDto>(
    `/UserProfile/${id}`,
    body
  );
  return data;
}

export async function deleteProfile(id: string): Promise<void> {
  await apiClient.delete(`/UserProfile/${id}`);
}
