import ProfileMenuOverlay from "../components/ProfileMenuOverlay";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Footer from "../../../components/Footer";
import ProfileHeader from "../components/ProfileHeader";
import ProfileInfoBlock from "../components/ProfileInfoBlock";
import ProfilePhotoCard from "../components/ProfilePhotoCard";
import ProfileTagSection from "../components/ProfileTagSection";
import InfoBubble from "../../lawn/components/InfoBubble";


// Year Images
import firstYearImg from "../../../../assets/images/account_year_images/1st_year_rotunda.png";
import secondYearImg from "../../../../assets/images/account_year_images/2nd_year_rotunda.png";
import thirdYearImg from "../../../../assets/images/account_year_images/3rd_year_rotunda.png";
import fourthYearImg from "../../../../assets/images/account_year_images/4th_year_rotunda.png";
import gradImg from "../../../../assets/images/account_year_images/Grad_rotunda.png";
import hooImg from "../../../../assets/images/account_year_images/Hoo_rotunda.png";

import { useMockProfile } from "../mockProfileStore";
import { useAuth } from "../../auth/AuthProvider";

const NAVY = "#002562";
const PAGE_BG = "#EAF1F8";
const CARD_BG = "#FFFFFF";
const TAN = "#F2CF9D";
const HEADER_H = 110;

function getYearImage(yearLabel?: string) {
  if (!yearLabel) return hooImg;

  const normalized = yearLabel.toLowerCase().trim();

  if (normalized.includes("1st year")) return firstYearImg;
  if (normalized.includes("2nd year")) return secondYearImg;
  if (normalized.includes("3rd year")) return thirdYearImg;
  if (normalized.includes("4th year")) return fourthYearImg;
  if (normalized.includes("grad")) return gradImg;
  if (normalized.includes("hoo")) return hooImg;

  return hooImg;
}

export default function ProfileScreen() {
  const profile = useMockProfile();
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);
  const { signOut } = useAuth();

  const handleLogout = async () => {
    setMenuVisible(false);
    try {
      await signOut();
    } catch (error) {
      Alert.alert("Unable to log out", error instanceof Error ? error.message : "Try again.");
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.headerFixed}>
        <ProfileHeader onMenuPress={() => setMenuVisible(true)} />
      </View>

      <View style={styles.viewport}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Text style={styles.pageTitle}>My Profile</Text>
          <View style={styles.titleUnderline} />

          <InfoBubble
            profile={profile}
            expandEnabled={false}
            showHandle={false}
          />

          <View style={styles.bottomCard}>
            {/* MAJOR SECTION */}
            <View style={styles.majorRow}>
              <Image
                source={getYearImage(profile.yearLabel)}
                style={styles.yearBadge}
              />

              <View style={styles.rightSide}>
                {!!profile.pronouns && (
                  <View style={styles.pronounPill}>
                    <Text style={styles.pronounText}>
                      {profile.pronouns}
                    </Text>
                  </View>
                )}

                <View style={styles.majorTextWrap}>
                  <Text style={styles.majorLabel}>Major:</Text>
                  <Text style={styles.majorValue}>
                    {profile.major}
                  </Text>
                </View>
              </View>
            </View>

            <ProfilePhotoCard photoUri={profile.photoUri} />

            {!!profile.bio && (
              <>
                <Text style={styles.sectionTitle}>About me:</Text>
                <Text style={styles.aboutText}>{profile.bio}</Text>
              </>
            )}

            <ProfileTagSection title="Looking For" items={profile.lookingFor} />
            <ProfileTagSection title="Lifestyle" items={profile.lifestyle} />
            <ProfileTagSection
              title="Love Languages"
              items={profile.loveLanguages}
            />

            {/* ONLY spacing added here */}
            <View style={styles.firstBlockSpacing}>
              <ProfileInfoBlock
                label="When IÃ¢â‚¬â„¢m not in class, IÃ¢â‚¬â„¢m..."
                value={profile.favoriteClub}
                variant="tan"
              />
            </View>

            <ProfileInfoBlock
              label="My Favorite Cville Spot is..."
              value={profile.favoriteSpot}
              variant="blue"
            />
            <ProfileInfoBlock
              label="My Favorite Playlist:"
              value={profile.playlist}
              variant="tan"
            />
            <ProfileInfoBlock
              label="Instagram:"
              value={profile.instagram}
              variant="blue"
            />
          </View>
        </ScrollView>
      </View>

      <View style={styles.footerFixed}>
        <Footer />
      </View>

      <ProfileMenuOverlay
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        onEditProfile={() => {
          setMenuVisible(false);
          router.push("/profile/edit");
        }}
        onEditDoor={() => {
          setMenuVisible(false);
          router.push("/profile/door");
        }}
        onReportIssue={() => Alert.alert("Report An Issue", "Reporting is coming later.")}
        onLogout={() => void handleLogout()}
        onDeleteProfile={() => Alert.alert("Delete Account", "Accounts are still in development.")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: PAGE_BG,
  },

  headerFixed: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },

  viewport: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: HEADER_H + 10,
    paddingBottom: 110,
  },

  pageTitle: {
    color: NAVY,
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "900",
    marginBottom: 10,
  },

  titleUnderline: {
    height: 2,
    backgroundColor: "#2A5AA6",
    marginBottom: 12,
    width: "100%",
  },

  bottomCard: {
    backgroundColor: CARD_BG,
    borderRadius: 24,
    marginTop: 14,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 18,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },

  majorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  yearBadge: {
    width: 96,
    height: 96,
    resizeMode: "contain",
    marginRight: 18,
    transform: [{ scale: 1.4 }],
  },

  rightSide: {
    flex: 1,
    justifyContent: "center",
  },

  majorTextWrap: {
    marginTop: -5,
  },

  majorLabel: {
    color: NAVY,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: "800",
    marginBottom: 6,
  },

  majorValue: {
    color: NAVY,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: "500",
  },

  pronounPill: {
    alignSelf: "flex-end",
    backgroundColor: TAN,
    paddingHorizontal: 18,
    paddingVertical: 6,
    borderRadius: 999,
    marginRight: 6,
    marginTop: -4,
  },

  pronounText: {
    color: NAVY,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "700",
    fontStyle: "italic",
  },

  sectionTitle: {
    color: NAVY,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: "800",
    marginBottom: 10,
  },

  aboutText: {
    color: "#1C1C1C",
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 20,
  },

  firstBlockSpacing: {
    marginTop: 15,
  },

  footerFixed: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
});
