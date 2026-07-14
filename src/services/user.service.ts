import { DecodedIdToken } from "firebase-admin/auth";
import { UserDocument, UserModel } from "../models/user.model";

export const findOrCreateUserFromToken = async (
  decodedToken: DecodedIdToken
): Promise<UserDocument> => {
  const existing = await UserModel.findOne({ firebaseUid: decodedToken.uid });

  if (existing) {
    return existing;
  }

  return UserModel.create({
    firebaseUid: decodedToken.uid,
    email: decodedToken.email ?? "",
    displayName: decodedToken.name,
  });
};
